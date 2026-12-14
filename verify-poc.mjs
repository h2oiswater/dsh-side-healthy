// One-off acceptance for the PoC reminder rules. Run with `node verify-poc.mjs`.
import assert from 'node:assert/strict';
import { ACTIVITY_IDS } from './plugin/activities.js';
import { createBrowserState, STORAGE_KEY } from './plugin/browser-state.js';
import { advance, applyAction, createState, getView, readState } from './plugin/state.js';

const minute = 60_000;
// Local times match the work schedule. February 2, 2026 is a Monday.
const at = (day, hour, minutes = 0, seconds = 0) => new Date(2026, 1, day, hour, minutes, seconds).getTime();
const settings = { enabled: true, days: [1, 3], start: '09:00', end: '17:00', interval: 30 };
const firstChoice = () => 0;
const noDraw = () => assert.fail('该路径不应抽取随机动作');
const act = (state, now, type, fields, rng = noDraw) => applyAction(state, { type, ...fields }, now, rng);
const claim = (state, now, rng = firstChoice) => advance(state, now, true, rng);
const enable = (now) => act(createState(), now, 'settings', { settings });
const reload = (state) => readState(JSON.stringify(state));

let failures = 0;
async function verify(name, run) {
  try {
    await run();
    console.log(`PASS ${name}`);
  } catch (error) {
    failures += 1;
    console.error(`FAIL ${name}\n${error.stack}`);
  }
}

await verify('默认关闭，手动活动和短走设置可用，活动中不能换卡', () => {
  const now = at(2, 7);
  const initial = readState(null);
  assert.equal(getView(initial, now).status, 'off');
  assert.equal(getView(initial, now).settings.interval, 30);
  assert.equal(Object.hasOwn(getView(initial, now), 'recommendedCard'), false);
  let state = act(initial, now, 'start', { card: 'walk' });
  assert.equal(getView(state, now).status, 'activity');
  assert.equal(getView(state, now).activity.card, 'walk');
  assert.equal(getView(state, now).activity.walkMinutes, 2);
  state = act(state, now, 'walk-duration', { minutes: 3 });
  assert.equal(getView(state, now).activity.walkMinutes, 3);
  assert.equal(getView(state, now).activity.walkEndsAt, null);
  state = reload(act(state, now, 'walk', { minutes: 5 }));
  const walkEndsAt = now + 5 * minute;
  assert.equal(getView(state, now).activity.walkEndsAt, walkEndsAt);
  const later = now + minute;
  assert.equal(act(state, later, 'card', { card: 'shoulders', activityId: state.activity.id }), state);
  assert.equal(act(state, later, 'walk-duration', { minutes: 2 }), state);
  assert.equal(act(state, later, 'walk', { minutes: 2 }), state);
  assert.equal(getView(claim(state, walkEndsAt, noDraw), walkEndsAt).status, 'activity');
  const ended = act(state, walkEndsAt, 'end');
  assert.equal(getView(ended, walkEndsAt).status, 'off');
  assert.equal(getView(ended, walkEndsAt).activity, null);
});

await verify('未展示提醒在同一时段内可补发，含逾期正好 5 分钟', () => {
  const due = at(2, 9, 30);
  const state = reload(enable(at(2, 9)));
  for (const now of [due, due + 5 * minute]) {
    const unclaimed = advance(state, now, false, noDraw);
    const view = getView(unclaimed, now);
    assert.equal(view.status, 'due');
    assert.equal(view.nextAt, due);
    assert.equal(unclaimed.notice, null);
    assert.equal(view.notice, null);
    const claimed = claim(unclaimed, now);
    assert.equal(claimed.notice.id, due);
    assert.equal(claimed.notice.expiresAt, now + minute);
    assert.equal(claimed.notice.card, 'walk');
  }
});

await verify('超过 5 分钟或跨过原时段的旧提醒直接跳过', () => {
  const overdue = at(2, 9, 35) + 1;
  const state = claim(reload(enable(at(2, 9))), overdue, noDraw);
  const view = getView(state, overdue);
  assert.equal(view.notice, null);
  assert.equal(view.status, 'waiting');
  assert.ok(view.nextAt > overdue && view.nextAt < at(2, 17), '应安排本时段的未来到期点');

  const nextStart = at(4, 9);
  const next = claim(reload(enable(at(2, 16, 29))), nextStart, noDraw);
  assert.equal(getView(next, nextStart).notice, null);
  assert.equal(getView(next, nextStart).nextAt, at(4, 9, 30));
});

await verify('已展示的提醒刷新后不能重复认领，过期按原到期时间续排', () => {
  const originalDue = at(2, 9, 30);
  const shownAt = originalDue + 2 * minute;
  const claimed = claim(enable(at(2, 9)), shownAt);
  const copy = reload(claimed);
  assert.equal(claim(copy, shownAt + minute - 1, noDraw), copy);
  assert.deepEqual(getView(copy, shownAt).notice, claimed.notice);
  const expiredAt = shownAt + minute;
  const expired = claim(copy, expiredAt, noDraw);
  assert.equal(getView(expired, expiredAt).notice, null);
  assert.equal(getView(expired, expiredAt).nextAt, at(2, 10));
  assert.equal(expired.lastRandomCard, claimed.notice.card);
  const staleSkip = act(copy, expiredAt, 'skip', { id: claimed.notice.id });
  assert.deepEqual(staleSkip, expired);
  const next = claim(reload(expired), at(2, 10));
  assert.equal(next.notice.id, at(2, 10));
  assert.notEqual(next.notice.card, claimed.notice.card);
});

await verify('延后只保留同一工作段的动作，恰到段末或跨段会重抽', () => {
  for (const [due, clickedAt, expected, sameWindow] of [
    [at(2, 16, 45), at(2, 16, 45, 20), at(2, 16, 55, 20), true],
    [at(2, 16, 50), at(2, 16, 50), at(4, 9, 30), false],
    [at(2, 16, 51), at(2, 16, 51), at(4, 9, 30), false],
  ]) {
    const claimed = claim(enable(due - 30 * minute), due, () => 0.5);
    const snoozed = reload(act(claimed, clickedAt, 'snooze', { id: claimed.notice.id }));
    const view = getView(snoozed, clickedAt);
    assert.equal(view.notice, null);
    assert.equal(view.nextAt, expected);
    assert.equal(snoozed.lastRandomCard, claimed.notice.card);
    assert.equal(claim(snoozed, expected - 1, noDraw).notice, null);
    const next = claim(snoozed, expected, sameWindow ? noDraw : firstChoice);
    assert.equal(next.notice.id, expected);
    assert.equal(next.notice.card, sameWindow ? claimed.notice.card : 'walk');
    const started = act(next, expected, 'start', { id: expected, card: 'unknown' });
    assert.equal(started.activity.card, next.notice.card);
    assert.equal(started.lastRandomCard, next.lastRandomCard);
  }
});

await verify('延后提醒过期时保留随机记录，下一次新提醒才抽取', () => {
  const due = at(2, 9, 30);
  const claimed = claim(enable(at(2, 9)), due);
  const snoozed = act(claimed, due, 'snooze', { id: due });
  for (const withNotice of [false, true]) {
    const pending = withNotice ? claim(reload(snoozed), snoozed.nextAt, noDraw) : reload(snoozed);
    const expiredAt = withNotice ? pending.notice.expiresAt : pending.nextAt + 5 * minute + 1;
    const expired = claim(pending, expiredAt, noDraw);
    assert.equal(expired.notice, null);
    assert.equal(expired.snoozedCard, null);
    assert.equal(expired.lastRandomCard, claimed.notice.card);
    assert.notEqual(claim(expired, expired.nextAt).notice.card, claimed.notice.card);
  }
});

await verify('暂停清掉延后，活动中停止提醒，操作后按当前状态续排', () => {
  const due = at(2, 9, 30);
  const claimed = claim(enable(at(2, 9)), due);
  const snoozed = act(claimed, due, 'snooze');
  const paused = act(snoozed, due + minute, 'pause');
  const later = at(2, 10);
  const pausedView = getView(claim(reload(paused), later, noDraw), later);
  assert.equal(pausedView.notice, null);
  assert.equal(pausedView.nextAt, null);
  assert.equal(pausedView.status, 'paused');
  assert.equal(paused.snoozedCard, null);

  const manual = reload(act(paused, later, 'start', { card: 'shoulders' }));
  assert.equal(getView(manual, later).activity.card, 'shoulders');
  assert.equal(getView(act(manual, later, 'done'), later).status, 'paused');
  assert.equal(getView(act(paused, later, 'reset'), later).status, 'paused');

  const resumed = act(paused, later, 'resume');
  const newDue = at(2, 10, 30);
  assert.equal(getView(resumed, later).nextAt, newDue);
  const notice = claim(resumed, newDue);
  const active = act(notice, newDue, 'start', { id: newDue });
  const afterActivity = at(2, 11, 15);
  const activeView = getView(claim(reload(active), afterActivity, noDraw), afterActivity);
  assert.equal(activeView.status, 'activity');
  assert.equal(activeView.notice, null);
  for (const type of ['done', 'end', 'reset']) {
    assert.equal(getView(act(active, afterActivity, type), afterActivity).nextAt, at(2, 11, 45), type);
  }
  const skipAt = newDue + 20_000;
  assert.equal(getView(act(notice, skipAt, 'skip'), skipAt).nextAt, skipAt + 30 * minute);
});

await verify('工作时段包含开始、排除结束，剩余时间不足则跳到下个工作日', () => {
  const start = at(2, 9);
  const end = at(2, 17);
  const before = enable(start - 1);
  assert.equal(getView(before, start - 1).status, 'outside');
  assert.equal(getView(advance(before, start), start).status, 'waiting');
  assert.equal(getView(before, start).nextAt, start + 30 * minute);
  for (const now of [end - 30 * minute, end - 29 * minute]) {
    const next = enable(now);
    assert.equal(getView(next, now).nextAt, at(4, 9, 30));
    assert.equal(claim(next, end, noDraw).notice, null);
  }
});

await verify('研发间隔为 1 分钟，段末收起提示，相邻到期点只抽取新提醒', () => {
  const end = at(2, 17);
  const lastDue = end - 30_000;
  const enabledAt = lastDue - minute;
  const debug = act(enable(enabledAt), enabledAt, 'debugInterval', { enabled: true });
  const debugView = getView(debug, enabledAt);
  assert.equal(debugView.debugInterval, true);
  assert.equal(debugView.settings.interval, 30);
  assert.equal(debugView.nextAt, lastDue);
  const claimed = claim(reload(debug), lastDue);
  assert.ok(getView(claimed, end - 1).notice);
  const endView = getView(claim(claimed, end, noDraw), end);
  assert.equal(endView.status, 'outside');
  assert.equal(endView.notice, null);
  assert.equal(endView.nextAt, at(4, 9, 1));

  const start = at(2, 9);
  const firstDue = start + minute;
  const first = claim(act(enable(start), start, 'debugInterval', { enabled: true }), firstDue);
  let calls = 0;
  const second = claim(first, firstDue + minute, () => { calls += 1; return 0; });
  assert.equal(calls, 1);
  assert.equal(second.notice.id, firstDue + minute);
  assert.notEqual(second.notice.card, first.notice.card);
});

await verify('旧 v1 状态保留设置、活动、计时和既有提示，缺卡使用固定短走', () => {
  const now = at(2, 9, 30);
  const oldState = {
    settings, paused: false, debugInterval: false, rotationIndex: 7, nextAt: null, notice: null,
    lastCompletedAt: now - 30 * minute,
  };
  for (const card of ['walk', 'shoulders']) {
    const activity = { card, walkMinutes: 3, walkEndsAt: now + 2 * minute };
    const migrated = reload({ ...oldState, activity });
    assert.deepEqual(migrated.settings, settings);
    assert.deepEqual(getView(migrated, now).activity, { id: 0, ...activity });
    assert.equal(migrated.lastCompletedAt, oldState.lastCompletedAt);
    assert.equal(migrated.lastRandomCard, null);
    assert.equal(Object.hasOwn(migrated, 'rotationIndex'), false);
  }
  const oldNotice = { id: now, expiresAt: now + minute };
  const withOldNotice = { ...oldState, nextAt: now, notice: oldNotice, lastRandomCard: 'shoulders' };
  const migrated = reload(withOldNotice);
  assert.equal(claim(migrated, now, noDraw), migrated);
  assert.deepEqual(migrated.notice, { ...oldNotice, card: 'walk' });
  const savedNotice = reload({ ...withOldNotice, notice: { ...oldNotice, card: 'neck-turn' } });
  const fromNotice = act(savedNotice, now, 'start', { id: now, card: 'walk' });
  assert.equal(fromNotice.activity.card, 'neck-turn');
  assert.equal(fromNotice.lastRandomCard, 'shoulders');
});

await verify('跳过、漏提醒和重复响应都不消耗随机记录', () => {
  const due = at(2, 9, 30);
  const unclaimed = enable(at(2, 9));
  const unclaimedSkip = act(unclaimed, due, 'skip');
  assert.equal(unclaimedSkip.lastRandomCard, null);

  const claimed = claim(unclaimed, due);
  const response = { id: claimed.notice.id };
  const skipped = reload(act(claimed, due, 'skip', response));
  assert.equal(skipped.lastRandomCard, claimed.notice.card);
  for (const type of ['skip', 'start', 'snooze']) {
    assert.equal(act(skipped, due, type, response), skipped);
  }
  const missed = claim(skipped, skipped.nextAt + 5 * minute + 1, noDraw);
  assert.equal(missed.lastRandomCard, skipped.lastRandomCard);
});

await verify('手选不消耗随机记录，无效选择、提醒 ID 和活动中开始无作用', () => {
  const now = at(2, 9);
  const initial = createState();
  for (const card of ['unknown', null, undefined]) {
    assert.equal(act(initial, now, 'start', { card }), initial);
  }
  assert.equal(act(initial, now, 'start', { id: now }), initial);
  let state = act(initial, now, 'start', {}, firstChoice);
  assert.equal(state.activity.card, 'walk');
  assert.equal(act(state, now, 'start'), state);
  assert.equal(act(state, now, 'start', { card: 'shoulders' }), state);
  state = act(state, now, 'done');
  for (const card of ['walk', 'neck-side']) {
    state = reload(act(state, now, 'start', { card }));
    assert.equal(state.activity.card, card);
    assert.equal(state.lastRandomCard, 'walk');
    state = act(state, now, 'end');
  }
  state = act(reload(state), now, 'start', {}, firstChoice);
  assert.equal(state.activity.card, 'shoulders');
});

await verify('首页和提醒覆盖全部 11 项，两个入口共用上次抽取记录', () => {
  assert.equal(ACTIVITY_IDS.length, 11);
  const now = at(2, 9);
  const due = at(2, 9, 30);
  const dueState = enable(now);
  const fromHome = (state, rng) => act(state, now, 'start', {}, rng).activity.card;
  const fromReminder = (state, rng) => claim(state, due, rng).notice.card;
  for (const lastRandomCard of [null, ...ACTIVITY_IDS]) {
    const candidates = ACTIVITY_IDS.filter(card => card !== lastRandomCard);
    const state = reload({ ...dueState, lastRandomCard });
    for (const draw of [fromHome, fromReminder]) {
      const outcomes = candidates.map((_, index) => draw(state, () => (index + 0.5) / candidates.length));
      assert.deepEqual(outcomes, candidates);
    }
  }

  let state = act(dueState, now, 'start', {}, firstChoice);
  assert.equal(state.activity.card, 'walk');
  state = act(state, now, 'done');
  const notice = claim(reload(state), due);
  assert.equal(notice.notice.card, 'shoulders');
  const home = act(reload(notice), due, 'start', {}, firstChoice);
  assert.equal(home.activity.card, 'walk');
});

await verify('另一窗口开始新活动后拒绝旧活动操作和首页重置', () => {
  const now = at(2, 9);
  const first = act(createState(), now, 'start', { card: 'walk' });
  const oldId = first.activity.id;
  const finished = act(reload(first), now, 'done', { activityId: oldId });
  assert.equal(finished.activity, null);
  assert.equal(act(finished, now + 1, 'reset', { activityId: null }).lastCompletedAt, now + 1);
  const second = reload(act(reload(finished), now, 'start', { card: 'walk' }));
  const currentId = second.activity.id;
  assert.ok(currentId > oldId);
  for (const [type, fields] of [
    ['done'], ['end'], ['card', { card: 'shoulders' }], ['walk', { minutes: 2 }],
    ['walk-duration', { minutes: 3 }], ['reset'],
  ]) {
    assert.equal(act(second, now, type, { activityId: oldId, ...fields }), second);
  }
  assert.equal(act(second, now + 1, 'reset', { activityId: null }), second);
  const duration = act(second, now, 'walk-duration', { minutes: 3, activityId: currentId });
  const walking = reload(act(duration, now, 'walk', { minutes: 3, activityId: currentId }));
  assert.equal(act(walking, now, 'card', { card: 'shoulders', activityId: currentId }), walking);
  assert.equal(walking.activity.id, currentId);
  assert.equal(walking.activity.walkEndsAt, now + 3 * minute);
  assert.equal(act(walking, now, 'end', { activityId: currentId }).activity, null);
});

function sharedBrowser(initial, rng = firstChoice) {
  const pending = [];
  const mounted = { getSnapshot: () => 'session', subscribe: () => () => {} };
  let raw = JSON.stringify(initial);
  let locked = false;
  let draws = 0;
  let writes = 0;
  return {
    get draws() { return draws; },
    get writes() { return writes; },
    get waiting() { return pending.length; },
    get stored() { return readState(raw); },
    grant() {
      assert.ok(pending.length, '应先有待处理的锁请求');
      locked = true;
      try { pending.shift()(); } finally { locked = false; }
    },
    page() {
      const browser = new EventTarget();
      const document = new EventTarget();
      let tick;
      Object.assign(document, { visibilityState: 'visible', hasFocus: () => true });
      Object.assign(browser, {
        document,
        navigator: { locks: {
          request: (_name, _options, run) => new Promise((resolve, reject) => {
            pending.push(() => {
              try { resolve(run()); } catch (error) { reject(error); }
            });
          }),
        } },
        localStorage: {
          getItem(key) { assert.equal(key, STORAGE_KEY); return raw; },
          setItem(key, value) {
            assert.equal(key, STORAGE_KEY);
            assert.ok(locked, '共享状态写入应持有锁');
            raw = value;
            writes += 1;
          },
        },
        setInterval(callback) { tick = callback; return 1; },
        clearInterval() {},
      });
      const runtime = createBrowserState(browser, mounted, () => {
        draws += 1;
        assert.ok(locked, '候选预判和渲染不应抽取');
        return rng();
      });
      return { browser, runtime, tick: () => tick() };
    },
  };
}

await verify('两个窗口读到旧到期点，只有成功认领的事务抽取并展示', async () => {
  const realNow = Date.now;
  const due = at(2, 9, 30);
  Date.now = () => due;
  const shared = sharedBrowser(enable(at(2, 9)), () => 0.5);
  const first = shared.page();
  const second = shared.page();
  try {
    for (const page of [first, second]) {
      assert.equal(page.runtime.getSnapshot().view.notice, null);
      page.runtime.mountOverlay();
      page.tick();
    }
    assert.equal(shared.waiting, 2);
    assert.equal(shared.draws, 0);
    assert.equal(shared.writes, 0);
    shared.grant();
    assert.equal(shared.draws, 1);
    assert.equal(shared.writes, 1);
    const saved = shared.stored.notice;
    assert.equal(first.runtime.getSnapshot().showNotice, true);
    assert.equal(second.runtime.getSnapshot().view.notice, null);
    shared.grant();
    assert.equal(shared.draws, 1);
    assert.equal(shared.writes, 1);
    assert.deepEqual(second.runtime.getSnapshot().view.notice, saved);
    assert.equal(second.runtime.getSnapshot().showNotice, false);
    const rejected = second.runtime.respond({ type: 'start', id: due }, due, 'session');
    shared.grant();
    assert.equal(await rejected, false);
    const accepted = first.runtime.respond({ type: 'start', id: due }, due, 'session');
    shared.grant();
    assert.equal(await accepted, true);
    assert.equal(shared.stored.activity.card, saved.card);
    assert.equal(shared.draws, 1);
  } finally {
    first.runtime.dispose();
    second.runtime.dispose();
    Date.now = realNow;
  }
});

await verify('两个窗口排队开始只抽一次，手选先提交时随机开始不抽', async () => {
  for (const manualFirst of [false, true]) {
    const shared = sharedBrowser(createState());
    const first = shared.page();
    const second = shared.page();
    try {
      const start = manualFirst ? { type: 'start', card: 'scapular' } : { type: 'start' };
      const winning = first.runtime.dispatch(start);
      const losing = second.runtime.dispatch({ type: 'start' });
      assert.equal(shared.draws, 0);
      assert.equal(shared.writes, 0);
      shared.grant();
      shared.grant();
      assert.equal(await winning, true);
      assert.equal(await losing, false);
      assert.equal(shared.draws, manualFirst ? 0 : 1);
      assert.equal(shared.writes, 1);
      assert.equal(shared.stored.activity.card, manualFirst ? 'scapular' : 'walk');
      assert.equal(shared.stored.lastRandomCard, manualFirst ? null : 'walk');
    } finally {
      first.runtime.dispose();
      second.runtime.dispose();
    }
  }
});

await verify('已展示的旧版无卡提醒在新窗口恢复为短走，且不会再弹出', () => {
  const realNow = Date.now;
  const due = at(2, 9, 30);
  Date.now = () => due;
  const oldState = { ...enable(at(2, 9)), notice: { id: due, expiresAt: due + minute }, rotationIndex: 7 };
  const shared = sharedBrowser(oldState, noDraw);
  const page = shared.page();
  try {
    page.runtime.mountOverlay();
    page.tick();
    const snapshot = page.runtime.getSnapshot();
    assert.equal(snapshot.view.notice.card, 'walk');
    assert.equal(snapshot.showNotice, false);
    assert.equal(shared.waiting, 0);
    assert.equal(shared.draws, 0);
    assert.equal(shared.writes, 0);
  } finally {
    page.runtime.dispose();
    Date.now = realNow;
  }
});

if (failures) process.exitCode = 1;
