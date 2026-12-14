import { createElement as h, Fragment, useEffect, useId, useRef, useState } from 'react'
import { activityMessages } from './activities.js'
import { ActivityDemo } from './activity-demo.js'
import { CoverArtwork } from './cover-art.js'

const weekdays = [1, 2, 3, 4, 5, 6, 0]
const reminderIntervals = [30, 45, 60]
const walkDurations = [2, 3, 5]
const demoDuration = 12_000

export const panelMessages = {
  zh: {
    nextIn: '距下次提醒',
    nextAt: '下次提醒 · {day} {time}',
    remainingMinutes: '{minutes} 分钟',
    remainingHours: '{hours} 小时 {minutes} 分钟',
    statusOff: '提醒已关闭',
    statusPaused: '暂停中',
    statusOutside: '工作时段外',
    statusWaiting: '暂未安排下次提醒',
    noReminderPlan: '请检查适用星期和工作时段。工作时段需长于提醒间隔。',
    shortPeriod: '工作时段需要长于提醒间隔。',
    statusDue: '提醒已到点',
    start: '现在活动',
    reset: '刚活动过',
    resetFeedback: '已记录本次活动',
    settings: '提醒设置',
    pause: '暂停提醒',
    resume: '恢复提醒',
    enabled: '开启提醒',
    days: '适用星期',
    weekday0: '周日',
    weekday1: '周一',
    weekday2: '周二',
    weekday3: '周三',
    weekday4: '周四',
    weekday5: '周五',
    weekday6: '周六',
    workPeriod: '工作时段',
    workStart: '开始时间',
    workEnd: '结束时间',
    interval: '提醒间隔',
    testInterval: '当前为开发调试间隔 · 1 分钟',
    invalidTimes: '请选择早于结束时间的开始时间。',
    missingDays: '请至少选择一个适用星期。',
    save: '保存设置',
    cancel: '取消',
    heroTitle: '动一动，歇一歇',
    heroDescription: '随机开启一项工位活动。',
    activityLibrary: '全部活动',
    libraryDescription: '按动作类型浏览，选一项直接开始。',
    backHome: '返回活动首页',
    categoryWalk: '短走',
    categoryUpper: '肩颈与上肢',
    categorySeated: '坐姿活动',
    categoryStanding: '起身活动',
    startFromLibrary: '开始',
    activitySteps: '动作步骤',
    walkProgress: '计时进度',
    walkDurationRange: '2–5 分钟',
    activitySafety: '按自己舒服的幅度活动。疼痛或明显不适时停止。',
    walkDuration: '短走时长',
    walkTimer: '短走倒计时',
    walkStart: '开始计时',
    walkExpired: '时间到',
    shoulderUp: '上提',
    shoulderBack: '向后',
    shoulderDown: '放松落下',
    demoPlay: '播放示范',
    demoStop: '停止示范',
    demoReplay: '重播示范',
    demoDetails: '静音 · 12 秒',
    done: '完成',
    end: '结束',
    snooze: '10 分钟后',
    snoozeNextPeriod: '当前工作时段将在 10 分钟内结束。下个工作时段会重新计时。',
    skip: '跳过',
  },
  en: {
    nextIn: 'Until the next reminder',
    nextAt: 'Next reminder · {day} {time}',
    remainingMinutes: '{minutes} min',
    remainingHours: '{hours} hr {minutes} min',
    statusOff: 'Reminders are off',
    statusPaused: 'Reminders paused',
    statusOutside: 'Outside work hours',
    statusWaiting: 'No reminder scheduled yet',
    noReminderPlan: 'Check your workdays and hours. Work hours must be longer than the reminder interval.',
    shortPeriod: 'Work hours must be longer than the reminder interval.',
    statusDue: 'Reminder due',
    start: 'Take a break now',
    reset: 'I just moved',
    resetFeedback: 'Activity recorded',
    settings: 'Reminder settings',
    pause: 'Pause reminders',
    resume: 'Resume reminders',
    enabled: 'Enable reminders',
    days: 'Workdays',
    weekday0: 'Sun',
    weekday1: 'Mon',
    weekday2: 'Tue',
    weekday3: 'Wed',
    weekday4: 'Thu',
    weekday5: 'Fri',
    weekday6: 'Sat',
    workPeriod: 'Work hours',
    workStart: 'Start time',
    workEnd: 'End time',
    interval: 'Reminder interval',
    testInterval: 'Developer test interval · 1 min',
    invalidTimes: 'Choose a start time before the end time.',
    missingDays: 'Select at least one workday.',
    save: 'Save settings',
    cancel: 'Cancel',
    heroTitle: 'Move a little. Take a break.',
    heroDescription: 'Start a randomly picked desk activity.',
    activityLibrary: 'All activities',
    libraryDescription: 'Browse by movement type and pick one to start.',
    backHome: 'Back to activity home',
    categoryWalk: 'Short walks',
    categoryUpper: 'Neck, shoulders and arms',
    categorySeated: 'Seated movements',
    categoryStanding: 'Standing movements',
    startFromLibrary: 'Start',
    activitySteps: 'Movement steps',
    walkProgress: 'Timer progress',
    walkDurationRange: '2–5 min',
    activitySafety: 'Move within a comfortable range. Stop if you feel pain or noticeable discomfort.',
    walkDuration: 'Walk duration',
    walkTimer: 'Walk countdown',
    walkStart: 'Start timer',
    walkExpired: 'Time’s up',
    shoulderUp: 'Lift',
    shoulderBack: 'Roll back',
    shoulderDown: 'Relax down',
    demoPlay: 'Play demo',
    demoStop: 'Stop demo',
    demoReplay: 'Replay demo',
    demoDetails: 'Silent · 12 sec',
    done: 'Done',
    end: 'End break',
    snooze: 'In 10 minutes',
    snoozeNextPeriod: 'Current work hours end within 10 minutes. The reminder interval will restart when work hours resume.',
    skip: 'Skip',
  },
}

function message(key, params = {}) {
  const text = panelMessages.zh[key] ?? activityMessages.zh[key]
  return text.replace(/\{(\w+)\}/g, (_, name) => String(params[name]))
}

function activityText(t, card, field) {
  return t(`activity-${card}-${field}`)
}

function Button({ variant = 'secondary', buttonRef, children, ...props }) {
  return h('button', {
    type: 'button',
    className: `dsh-exercise-button dsh-exercise-button--${variant}`,
    ref: buttonRef,
    ...props,
  }, children)
}

function Choices({ label, options, selected, onChange }) {
  const selectedValues = Array.isArray(selected) ? selected : [selected]
  return h('div', { className: 'dsh-exercise-choices', role: label ? 'group' : undefined, 'aria-label': label },
    options.map(({ value, text }) => h(Button, {
      key: value, variant: 'choice', 'aria-pressed': selectedValues.includes(value),
      onClick: () => onChange(value),
    }, text)),
  )
}

const activityGroups = [
  { variant: 'walk', label: 'categoryWalk', cards: ['walk'] },
  { variant: 'upper', label: 'categoryUpper', cards: ['shoulders', 'chin-tuck', 'neck-turn', 'neck-side', 'scapular', 'cross-arm'] },
  { variant: 'seated', label: 'categorySeated', cards: ['seated-twist', 'seated-march', 'ankle-flex'] },
  { variant: 'standing', label: 'categoryStanding', cards: ['sit-stand'] },
]

function PlaySymbol() {
  return h('span', { className: 'dsh-exercise-play-symbol', 'aria-hidden': true })
}

function Arrow({ back = false }) {
  return h('span', { className: 'dsh-exercise-arrow', 'data-back': back, 'aria-hidden': true })
}

function ActivityHero({ headingRef, onStart, t }) {
  return h('header', { className: 'dsh-exercise-cover dsh-exercise-hero' },
    h(CoverArtwork, { variant: 'hero', className: 'dsh-exercise-cover-art' }),
    h('div', { className: 'dsh-exercise-cover-copy' },
      h('h2', { ref: headingRef, tabIndex: -1 }, t('heroTitle')),
      h('p', null, t('heroDescription')),
      h(Button, { variant: 'sport', onClick: onStart }, h(PlaySymbol), t('start')),
    ),
  )
}

function ActivityLibrary({ headingRef, onBack, onStart, t }) {
  return h(Fragment, null,
    h('header', { className: 'dsh-exercise-library-header' },
      h(Button, { variant: 'quiet', onClick: onBack }, h(Arrow, { back: true }), t('backHome')),
      h('h2', { ref: headingRef, tabIndex: -1 }, t('activityLibrary')),
      h('p', { className: 'dsh-exercise-hint' }, t('libraryDescription')),
    ),
    activityGroups.map(({ label, variant, cards }) => h('div', { className: 'dsh-exercise-library-group', key: variant },
      h('h3', null, t(label)),
      h('ul', null, cards.map((card) => {
        const title = activityText(t, card, 'title')
        return h('li', { key: card }, h(Button, {
          variant: 'activity-row', onClick: () => onStart(card),
        },
          h('span', { className: 'dsh-exercise-thumbnail' }, h(CoverArtwork, { variant })),
          h('span', { className: 'dsh-exercise-library-name' }, title,
            card === 'walk' && h('span', { className: 'dsh-exercise-hint' }, t('walkDurationRange')),
          ),
          h('span', { className: 'dsh-exercise-row-action' }, h(PlaySymbol), h('span', null, t('startFromLibrary'))),
        ))
      })),
    )),
  )
}

function durationOptions(values, t) {
  return values.map((minutes) => ({ value: minutes, text: t('remainingMinutes', { minutes }) }))
}

function pad(number) {
  return String(number).padStart(2, '0')
}

function secondsUntil(end, now) {
  return Math.max(0, Math.ceil((end - now) / 1000))
}

function nextReminderTime(nextAt, t, language) {
  const next = new Date(nextAt)
  return t('nextAt', {
    day: t(`weekday${next.getDay()}`),
    time: new Intl.DateTimeFormat(language || 'zh', { hour: 'numeric', minute: '2-digit' }).format(next),
  })
}

function ReminderStatus({ status, nextAt, now, debugInterval, t, language }) {
  const titles = {
    off: 'statusOff', paused: 'statusPaused', outside: 'statusOutside', due: 'statusDue',
  }
  const hasNext = Number.isFinite(nextAt)
  const counting = status === 'waiting' && hasNext
  const minutes = counting ? Math.ceil(secondsUntil(nextAt, now) / 60) : 0
  const countdown = minutes < 60 ? t('remainingMinutes', { minutes }) : t('remainingHours', {
    hours: Math.floor(minutes / 60), minutes: minutes % 60,
  })
  return h('div', { className: 'dsh-exercise-status', 'data-status': status },
    h('div', { className: 'dsh-exercise-clock', 'aria-hidden': true }, h('span')),
    h('div', { className: 'dsh-exercise-status-copy' },
      h('h3', null, t(counting ? 'nextIn' : titles[status] ?? 'statusWaiting')),
      counting && h('div', { className: 'dsh-exercise-countdown', role: 'timer' }, countdown),
      hasNext && (status === 'outside' || counting) && h('p', null, nextReminderTime(nextAt, t, language)),
      !hasNext && ['waiting', 'outside'].includes(status) && h('p', null, t('noReminderPlan')),
      debugInterval && h('p', null, t('testInterval')),
    ),
  )
}

function workMinute(time) {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

function Settings({ id, settings, debugInterval, dispatch, onClose, t }) {
  const [changes, setChanges] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const errorId = useId()
  const draft = { ...settings, ...changes }
  const invalidTimes = !draft.start || !draft.end || draft.start >= draft.end
  const missingDays = draft.enabled && draft.days.length === 0
  const interval = debugInterval ? 1 : draft.interval
  const shortPeriod = draft.enabled && !invalidTimes && workMinute(draft.end) - workMinute(draft.start) <= interval
  let error
  if (invalidTimes) error = 'invalidTimes'
  else if (missingDays) error = 'missingDays'
  else if (shortPeriod) error = 'shortPeriod'
  const visibleError = submitted && error

  function update(key, value) {
    setChanges((current) => ({ ...current, [key]: value }))
  }

  function toggleDay(day) {
    const nextDays = weekdays.filter((value) => value === day
      ? !draft.days.includes(value)
      : draft.days.includes(value))
    update('days', nextDays)
  }

  function save(event) {
    event.preventDefault()
    setSubmitted(true)
    if (error) return
    dispatch({ type: 'settings', settings: draft })
    onClose()
  }

  return h('form', { id, className: 'dsh-exercise-settings', onSubmit: save },
    h('label', { className: 'dsh-exercise-switch' },
      h('span', null, t('enabled')),
      h('input', {
        type: 'checkbox', role: 'switch', checked: draft.enabled,
        onChange: (event) => update('enabled', event.target.checked),
      }),
      h('span', { className: 'dsh-exercise-switch-track', 'aria-hidden': true }),
    ),
    h('fieldset', { 'aria-describedby': visibleError === 'missingDays' ? errorId : undefined },
      h('legend', null, t('days')),
      h(Choices, {
        options: weekdays.map((value) => ({ value, text: t(`weekday${value}`) })),
        selected: draft.days,
        onChange: toggleDay,
      }),
    ),
    h('fieldset', null,
      h('legend', null, t('workPeriod')),
      h('div', { className: 'dsh-exercise-time-fields' },
        ['start', 'end'].map((key) => h('label', { key },
          h('span', null, t(key === 'start' ? 'workStart' : 'workEnd')),
          h('input', {
            type: 'time', value: draft[key],
            onChange: (event) => update(key, event.target.value),
            'aria-invalid': (visibleError === 'invalidTimes' || visibleError === 'shortPeriod') || undefined,
            'aria-describedby': visibleError === 'invalidTimes' || visibleError === 'shortPeriod' ? errorId : undefined,
          }),
        )),
      ),
    ),
    h('fieldset', null,
      h('legend', null, t('interval')),
      h(Choices, {
        options: durationOptions(reminderIntervals, t),
        selected: draft.interval, onChange: (value) => update('interval', value),
      }),
    ),
    visibleError && h('p', { id: errorId, className: 'dsh-exercise-error', role: 'alert' }, t(visibleError)),
    h('div', { className: 'dsh-exercise-actions' },
      h(Button, { variant: 'primary', type: 'submit' }, t('save')),
      h(Button, { onClick: onClose }, t('cancel')),
    ),
  )
}

function WalkTimer({ activity, now, dispatch, t }) {
  const total = activity.walkMinutes * 60
  const started = Number.isFinite(activity.walkEndsAt)
  const remaining = started ? Math.min(total, secondsUntil(activity.walkEndsAt, now)) : total
  const expired = started && remaining === 0
  const timerRef = useRef(null)
  const labelId = useId()

  function startWalk() {
    timerRef.current?.focus({ preventScroll: true })
    dispatch({ type: 'walk', minutes: activity.walkMinutes })
  }

  return h(Fragment, null,
    h('div', { className: 'dsh-exercise-walk-timer' },
      h('p', { id: labelId }, t('walkTimer')),
      h('div', { ref: timerRef, role: 'timer', tabIndex: -1, 'aria-labelledby': labelId },
        `${pad(Math.floor(remaining / 60))}:${pad(remaining % 60)}`),
      h('progress', { max: total, value: total - remaining, 'aria-label': t('walkProgress') }),
      h('div', { role: 'status' }, expired && t('walkExpired')),
      !started && h('div', { className: 'dsh-exercise-walk-controls' },
        h(Choices, {
          label: t('walkDuration'), options: durationOptions(walkDurations, t),
          selected: activity.walkMinutes, onChange: (minutes) => dispatch({ type: 'walk-duration', minutes }),
        }),
        h(Button, { onClick: startWalk }, h(PlaySymbol), t('walkStart')),
      ),
    ),
  )
}

function ShoulderDemo({ t }) {
  const [playback, setPlayback] = useState('ready')
  const playing = playback === 'playing'

  useEffect(() => {
    if (!playing) return
    const timeout = setTimeout(() => setPlayback('ended'), demoDuration)
    return () => clearTimeout(timeout)
  }, [playing])

  return h('div', { className: 'dsh-exercise-demo', 'data-playing': playing },
    h('div', { className: 'dsh-exercise-demo-stage', 'aria-hidden': true },
      h('div', { className: 'dsh-exercise-avatar' },
        h('div', { className: 'dsh-exercise-avatar-motion' }),
        h('div', { className: 'dsh-exercise-avatar-torso' }),
        h('div', { className: 'dsh-exercise-avatar-neck' }),
        h('div', { className: 'dsh-exercise-avatar-head' }),
        h('div', { className: 'dsh-exercise-avatar-arm' }),
      ),
      h('div', { className: 'dsh-exercise-demo-phases' },
        ['shoulderUp', 'shoulderBack', 'shoulderDown'].map((key) => h('span', { key }, t(key))),
      ),
    ),
    h('div', { className: 'dsh-exercise-demo-control' },
      h(Button, { onClick: () => setPlayback(playing ? 'ready' : 'playing') },
        h('span', { className: 'dsh-exercise-play-symbol', 'aria-hidden': true }),
        t(playing ? 'demoStop' : playback === 'ended' ? 'demoReplay' : 'demoPlay'),
      ),
      h('span', { className: 'dsh-exercise-hint' }, t('demoDetails')),
    ),
  )
}

function ActivityCard({ activity, now, dispatch, headingRef, t }) {
  const { card } = activity
  const { label, variant } = activityGroups.find(({ cards }) => cards.includes(card))
  let media
  if (card === 'walk') media = h(WalkTimer, { activity, now, dispatch, t })
  else if (card === 'shoulders') media = h(ShoulderDemo, { t })
  else media = h(ActivityDemo, { card, t })

  return h(Fragment, null,
    h('header', { className: 'dsh-exercise-cover dsh-exercise-session-cover' },
      h(CoverArtwork, { variant, className: 'dsh-exercise-cover-art' }),
      h('div', { className: 'dsh-exercise-cover-copy' },
        h('p', null, t(label)),
        h('h2', { ref: headingRef, tabIndex: -1 }, activityText(t, card, 'title')),
      ),
    ),
    h('p', { className: 'dsh-exercise-session-setup' }, activityText(t, card, 'setup')),
    media,
    h('div', { className: 'dsh-exercise-instructions' },
      h('h3', null, t('activitySteps')),
      h('ol', { className: 'dsh-exercise-steps' },
        ['step1', 'step2', 'step3'].map((step) => h('li', { key: step }, activityText(t, card, step))),
      ),
      h('p', { className: 'dsh-exercise-hint' }, t('activitySafety')),
    ),
  )
}

export function Panel({ view, now, dispatch, coordinationMessage, language, t = message }) {
  const [libraryOpen, setLibraryOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [resetFeedback, setResetFeedback] = useState(false)
  const settingsId = useId()
  const panelRef = useRef(null)
  const libraryButtonRef = useRef(null)
  const settingsButtonRef = useRef(null)
  const headingRef = useRef(null)
  const focusRequest = useRef(null)
  const activity = view.activity
  const inActivity = view.status === 'activity' && Boolean(activity)
  const screen = inActivity ? 'session' : libraryOpen ? 'library' : 'home'

  useEffect(() => {
    panelRef.current.scrollTop = 0
    if (focusRequest.current?.screen === screen) {
      const { ref } = focusRequest.current
      ref.current?.focus({ preventScroll: ref !== libraryButtonRef })
      focusRequest.current = null
    }
    if (screen === 'session') {
      setLibraryOpen(false)
      setSettingsOpen(false)
      setResetFeedback(false)
    }
  }, [screen])

  useEffect(() => {
    if (!resetFeedback) return
    const timeout = setTimeout(() => setResetFeedback(false), 3000)
    return () => clearTimeout(timeout)
  }, [resetFeedback])

  function dispatchActivity(action) {
    return dispatch({ ...action, activityId: activity.id })
  }

  async function changeActivity(action) {
    const request = { screen: inActivity ? 'home' : 'session', ref: headingRef }
    focusRequest.current = request
    const committed = await (inActivity ? dispatchActivity(action) : dispatch(action))
    if (committed === false && focusRequest.current === request) focusRequest.current = null
  }

  function toggleLibrary(open) {
    focusRequest.current = open
      ? { screen: 'library', ref: headingRef }
      : { screen: 'home', ref: libraryButtonRef }
    setLibraryOpen(open)
  }

  function closeSettings() {
    setSettingsOpen(false)
    settingsButtonRef.current?.focus()
  }

  const coordination = coordinationMessage && h('p', {
    className: 'dsh-exercise-hint', role: 'status',
  }, coordinationMessage)

  if (inActivity) {
    return h('section', { ref: panelRef, className: 'dsh-exercise-panel dsh-exercise-session' },
      h(ActivityCard, { key: activity.id, activity, now, dispatch: dispatchActivity, headingRef, t }),
      coordination,
      h('div', { className: 'dsh-exercise-session-actions' },
        h(Button, { variant: 'sport', onClick: () => changeActivity({ type: 'done' }) }, t('done')),
        h(Button, { onClick: () => changeActivity({ type: 'end' }) }, t('end')),
      ),
    )
  }

  if (libraryOpen) {
    return h('section', { ref: panelRef, className: 'dsh-exercise-panel dsh-exercise-library' },
      h(ActivityLibrary, {
        headingRef, onBack: () => toggleLibrary(false), onStart: (card) => changeActivity({ type: 'start', card }), t,
      }),
    )
  }

  const paused = view.status === 'paused'
  return h('section', { ref: panelRef, className: 'dsh-exercise-panel' },
    h(ActivityHero, { headingRef, onStart: () => changeActivity({ type: 'start' }), t }),
    h(Button, {
      variant: 'library', buttonRef: libraryButtonRef, onClick: () => toggleLibrary(true),
    }, h('span', { className: 'dsh-exercise-library-symbol', 'aria-hidden': true }),
    t('activityLibrary'), h(Arrow)),
    h('div', { className: 'dsh-exercise-reminders' },
      coordination || h(ReminderStatus, {
        status: view.status, nextAt: view.nextAt, now, debugInterval: view.debugInterval, t, language,
      }),
      h('div', { className: 'dsh-exercise-settings-bar' },
        h(Button, {
          variant: 'quiet', buttonRef: settingsButtonRef,
          'aria-expanded': settingsOpen, 'aria-controls': settingsOpen ? settingsId : undefined,
          onClick: () => setSettingsOpen((open) => !open),
        }, h('span', { className: 'dsh-exercise-disclosure', 'aria-hidden': true }), t('settings')),
        view.settings.enabled && h(Button, {
          variant: 'quiet', onClick: () => dispatch({ type: paused ? 'resume' : 'pause' }),
        }, t(paused ? 'resume' : 'pause')),
        h(Button, {
          variant: 'quiet',
          onClick: async () => {
            const committed = await dispatch({ type: 'reset', activityId: null })
            if (committed !== false) setResetFeedback(true)
          },
        }, t('reset')),
      ),
      h('div', { role: 'status', className: 'dsh-exercise-feedback' }, resetFeedback && t('resetFeedback')),
      settingsOpen && h(Settings, {
        id: settingsId, settings: view.settings, debugInterval: view.debugInterval,
        dispatch, onClose: closeSettings, t,
      }),
    ),
  )
}

export function Reminder({ view, now, dispatch, onStart, t = message }) {
  const titleId = useId()
  const root = useRef(null)
  const previousFocus = useRef(null)
  const notice = view.notice

  useEffect(() => {
    const element = root.current
    if (!element) return
    return () => {
      const target = previousFocus.current
      if (typeof target?.focus !== 'function') return
      queueMicrotask(() => {
        const doc = element.ownerDocument
        if (!element.isConnected && target.isConnected && doc.hasFocus() && doc.activeElement === doc.body) {
          target.focus({ preventScroll: true })
        }
      })
    }
  }, [notice?.id])

  function rememberFocus(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) previousFocus.current = event.relatedTarget
  }

  function forgetFocus(event) {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) previousFocus.current = null
  }

  function respond(type) {
    dispatch({ type, id: notice.id })
  }

  if (!notice) return null

  const end = new Date(now)
  const [hours, minutes] = view.settings.end.split(':').map(Number)
  end.setHours(hours, minutes, 0, 0)
  const snoozeHelp = now + 600_000 >= end.getTime() ? t('snoozeNextPeriod') : undefined

  return h('aside', {
    ref: root, className: 'dsh-exercise-notice', 'aria-labelledby': titleId,
    'data-window-drag-exclude': '', onFocus: rememberFocus, onBlur: forgetFocus,
  },
    h('div', { className: 'dsh-exercise-notice-title' },
      h('div', { className: 'dsh-exercise-clock', 'aria-hidden': true }, h('span')),
      h('h2', { id: titleId }, activityText(t, notice.card, 'prompt')),
    ),
    h('div', { className: 'dsh-exercise-actions' },
      h(Button, { variant: 'primary', onClick: onStart }, t('start')),
      h(Button, {
        title: snoozeHelp, 'aria-description': snoozeHelp, onClick: () => respond('snooze'),
      }, t('snooze')),
      h(Button, { variant: 'quiet', onClick: () => respond('skip') }, t('skip')),
    ),
  )
}
