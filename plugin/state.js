import { ACTIVITY_IDS } from './activities.js'

const MINUTE = 60_000
const RECOVERY_WINDOW = 5 * MINUTE
const SNOOZE_DURATION = 10 * MINUTE
const INTERVALS = [30, 45, 60]
const WALK_DURATIONS = [2, 3, 5]
const CLOCK_TIME = /^(?:[01]\d|2[0-3]):[0-5]\d$/

function isTimestamp(value) {
  return typeof value === 'number' && Number.isFinite(value) && Math.abs(value) <= 8.64e15
}

function readSequence(value) {
  return Number.isSafeInteger(value) && value >= 0 ? value : 0
}

export function createState() {
  return {
    settings: { enabled: false, days: [1, 2, 3, 4, 5], start: '09:00', end: '18:00', interval: 30 },
    paused: false,
    debugInterval: false,
    lastRandomCard: null,
    activitySequence: 0,
    nextAt: null,
    activity: null,
    notice: null,
    snoozedCard: null,
    lastCompletedAt: null,
  }
}

function normalizeSettings(value, defaults) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return defaults
  return {
    enabled: typeof value.enabled === 'boolean' ? value.enabled : defaults.enabled,
    days: Array.isArray(value.days)
      ? [...new Set(value.days.filter(day => Number.isInteger(day) && day >= 0 && day <= 6))].sort()
      : defaults.days,
    start: typeof value.start === 'string' && CLOCK_TIME.test(value.start) ? value.start : defaults.start,
    end: typeof value.end === 'string' && CLOCK_TIME.test(value.end) ? value.end : defaults.end,
    interval: INTERVALS.includes(value.interval) ? value.interval : defaults.interval,
  }
}

export function readState(raw) {
  const defaults = createState()
  if (typeof raw !== 'string') return defaults
  let stored
  try {
    stored = JSON.parse(raw)
  } catch {
    return defaults
  }
  if (!stored || typeof stored !== 'object' || Array.isArray(stored)) return defaults

  const settings = normalizeSettings(stored.settings, defaults.settings)
  const paused = settings.enabled && stored.paused === true
  const activity = ACTIVITY_IDS.includes(stored.activity?.card)
    ? {
        id: readSequence(stored.activity.id),
        card: stored.activity.card,
        walkMinutes: WALK_DURATIONS.includes(stored.activity.walkMinutes) ? stored.activity.walkMinutes : 2,
        walkEndsAt: isTimestamp(stored.activity.walkEndsAt) ? stored.activity.walkEndsAt : null,
      }
    : null
  const nextAt = settings.enabled && !paused && !activity && isTimestamp(stored.nextAt) ? stored.nextAt : null
  const notice = nextAt !== null && stored.notice?.id === nextAt &&
    isTimestamp(stored.notice.expiresAt) && stored.notice.expiresAt > nextAt
    ? {
        id: nextAt,
        expiresAt: stored.notice.expiresAt,
        card: ACTIVITY_IDS.includes(stored.notice.card) ? stored.notice.card : 'walk',
      }
    : null
  return {
    settings,
    paused,
    debugInterval: stored.debugInterval === true,
    lastRandomCard: ACTIVITY_IDS.includes(stored.lastRandomCard) ? stored.lastRandomCard : null,
    activitySequence: Math.max(readSequence(stored.activitySequence), activity?.id ?? 0),
    nextAt,
    activity,
    notice,
    snoozedCard: nextAt !== null && !notice && ACTIVITY_IDS.includes(stored.snoozedCard) ? stored.snoozedCard : null,
    lastCompletedAt: isTimestamp(stored.lastCompletedAt) ? stored.lastCompletedAt : null,
  }
}

function localTimeOn(date, clock) {
  const [hours, minutes] = clock.split(':').map(Number)
  const time = new Date(date)
  return time.setHours(hours, minutes, 0, 0)
}

function workWindow(date, settings) {
  if (!settings.days.includes(date.getDay()) || settings.start >= settings.end) return null
  const start = localTimeOn(date, settings.start)
  const end = localTimeOn(date, settings.end)
  return start < end ? { start, end } : null
}

function currentWindow(now, settings) {
  const window = workWindow(new Date(now), settings)
  return window && window.start <= now && now < window.end ? window : null
}

function schedule(state, now) {
  const { settings, debugInterval } = state
  if (settings.days.length === 0 || settings.start >= settings.end) return null
  const date = new Date(now)
  date.setHours(12, 0, 0, 0)
  const interval = debugInterval ? MINUTE : settings.interval * MINUTE

  // A second week covers a recurring workday shortened by a local clock change.
  for (let day = 0; day < 14; day += 1) {
    const window = workWindow(date, settings)
    if (window) {
      const nextAt = Math.max(window.start, now) + interval
      if (nextAt < window.end) return nextAt
    }
    date.setDate(date.getDate() + 1)
  }
  return null
}

function withReminder(state, nextAt, notice = null, snoozedCard = null) {
  return state.nextAt === nextAt && state.notice === notice && state.snoozedCard === snoozedCard
    ? state
    : { ...state, nextAt, notice, snoozedCard }
}

function restart(state, now) {
  const nextAt = state.settings.enabled && !state.paused && !state.activity
    ? schedule(state, now)
    : null
  return withReminder(state, nextAt)
}

function isCurrentDue(state, now, window) {
  const { nextAt, notice } = state
  if (!window || nextAt === null || nextAt < window.start || nextAt > now) return false
  return notice ? now < notice.expiresAt : now - nextAt <= RECOVERY_WINDOW
}

function drawCard(state, rng) {
  const candidates = ACTIVITY_IDS.filter(card => card !== state.lastRandomCard)
  return candidates[Math.floor(rng() * candidates.length)]
}

function reconcileReminder(state, now) {
  if (!state.settings.enabled || state.paused || state.activity) return withReminder(state, null)
  if (state.nextAt === null) return restart(state, now)

  const { nextAt, notice } = state
  if (isCurrentDue(state, now, currentWindow(now, state.settings))) return state
  if (nextAt > now && currentWindow(nextAt, state.settings)) return state
  if (notice && now >= notice.expiresAt) {
    const following = schedule(state, nextAt)
    if (following !== null && following >= now) return withReminder(state, following)
  }
  return restart(state, now)
}

export function needsAdvance(state, now, canClaim) {
  return reconcileReminder(state, now) !== state ||
    (canClaim && !state.notice && isCurrentDue(state, now, currentWindow(now, state.settings)))
}

export function advance(state, now, canClaim = false, rng = Math.random) {
  const current = reconcileReminder(state, now)
  if (!canClaim || current.notice) return current
  const window = currentWindow(now, current.settings)
  if (!isCurrentDue(current, now, window)) return current

  const drewCard = current.snoozedCard === null
  const card = drewCard ? drawCard(current, rng) : current.snoozedCard
  const updated = drewCard ? { ...current, lastRandomCard: card } : current
  return withReminder(updated, current.nextAt, {
    id: current.nextAt,
    expiresAt: Math.min(now + MINUTE, window.end),
    card,
  })
}

export function applyAction(state, action, now, rng = Math.random) {
  // A user action may arrive before the next browser tick processes the expired notice.
  if (state.notice && now >= state.notice.expiresAt) state = reconcileReminder(state, now)
  switch (action?.type) {
    case 'settings': {
      const settings = normalizeSettings(action.settings, state.settings)
      const previous = state.settings
      if (settings.enabled === previous.enabled && settings.start === previous.start &&
          settings.end === previous.end && settings.interval === previous.interval &&
          settings.days.join(',') === previous.days.join(',')) return state
      return restart({ ...state, settings, paused: settings.enabled && state.paused }, now)
    }
    case 'debugInterval':
      if (typeof action.enabled !== 'boolean' || action.enabled === state.debugInterval) return state
      return restart({ ...state, debugInterval: action.enabled }, now)
    case 'pause':
      return state.settings.enabled && !state.paused
        ? withReminder({ ...state, paused: true }, null)
        : state
    case 'resume':
      return state.paused ? restart({ ...state, paused: false }, now) : state
    case 'start': {
      const fromNotice = action.id !== undefined
      if (state.activity || (fromNotice && !matchesDue(state, action, now))) return state
      const automatic = !fromNotice && !Object.hasOwn(action, 'card')
      let card = action.card
      if (fromNotice) card = state.notice.card
      else if (automatic) card = drawCard(state, rng)
      if (!ACTIVITY_IDS.includes(card)) return state
      const updated = automatic ? { ...state, lastRandomCard: card } : state
      const activitySequence = state.activitySequence + 1
      const activity = { id: activitySequence, card, walkMinutes: 2, walkEndsAt: null }
      return withReminder({ ...updated, activitySequence, activity }, null)
    }
    case 'done':
    case 'end':
    case 'reset': {
      if (!matchesActivity(state, action) || (!state.activity && action.type !== 'reset')) return state
      const lastCompletedAt = action.type === 'end' ? state.lastCompletedAt : now
      const updated = state.activity || state.lastCompletedAt !== lastCompletedAt
        ? { ...state, activity: null, lastCompletedAt }
        : state
      return restart(updated, now)
    }
    case 'snooze':
    case 'skip': {
      const window = currentWindow(now, state.settings)
      if (!matchesDue(state, action, now, window)) return state
      if (action.type === 'skip') return restart(state, now)
      const snoozedAt = now + SNOOZE_DURATION
      return snoozedAt < window.end
        ? withReminder(state, snoozedAt, null, state.notice?.card ?? state.snoozedCard)
        : withReminder(state, schedule(state, window.end))
    }
    case 'walk':
    case 'walk-duration': {
      const { activity } = state
      if (!matchesActivity(state, action) || activity?.card !== 'walk' || activity.walkEndsAt !== null ||
          !WALK_DURATIONS.includes(action.minutes)) return state
      if (action.type === 'walk-duration') {
        return activity.walkMinutes === action.minutes
          ? state
          : { ...state, activity: { ...activity, walkMinutes: action.minutes } }
      }
      const walkEndsAt = now + action.minutes * MINUTE
      return { ...state, activity: { ...activity, walkMinutes: action.minutes, walkEndsAt } }
    }
    default:
      return state
  }
}

function matchesActivity(state, action) {
  return action.activityId === undefined || action.activityId === (state.activity?.id ?? null)
}

function matchesDue(state, action, now, window = currentWindow(now, state.settings)) {
  if (!state.settings.enabled || state.paused || state.activity || !isCurrentDue(state, now, window)) return false
  return action.id === undefined || state.notice?.id === action.id
}

export function getView(state, now) {
  const current = reconcileReminder(state, now)
  const { settings, paused, nextAt, activity, notice } = current
  const window = currentWindow(now, settings)
  let status = 'waiting'
  if (activity) status = 'activity'
  else if (!settings.enabled) status = 'off'
  else if (paused) status = 'paused'
  else if (!window) status = 'outside'
  else if (isCurrentDue(current, now, window)) status = 'due'
  return {
    status,
    nextAt,
    settings,
    activity,
    notice: status === 'due' ? notice : null,
    debugInterval: current.debugInterval,
  }
}
