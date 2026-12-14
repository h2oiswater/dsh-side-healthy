import { advance, applyAction, createState, getView, needsAdvance, readState } from './state.js'

export const STORAGE_KEY = 'dsh-side-exercise.state.v1'
const LOCK_NAME = 'dsh-side-exercise.state'

/** One runtime per page. Only the page that commits a claim can render its notice. */
export function createBrowserState(browser, mounted, rng = Math.random) {
  const { document } = browser
  const listeners = new Set()
  const lifecycle = new AbortController()
  let locks
  try { locks = browser.navigator.locks } catch { /* unavailable in this context */ }
  let mode = typeof locks?.request === 'function' ? 'ready' : 'noLocks'
  let state = createState()
  let snapshot
  let ownedNoticeId
  let overlayCount = 0
  let pageActive = true
  let ticking = false

  function degrade(reason, error) {
    mode = reason
    ownedNoticeId = undefined
    console.warn(`[dsh-side-exercise] ${reason}`, error)
  }

  function readShared() {
    if (mode === 'memoryOnly') return state
    try {
      return readState(browser.localStorage.getItem(STORAGE_KEY))
    } catch (error) {
      degrade('memoryOnly', error)
      return state
    }
  }

  function publish(next, now) {
    state = next
    const session = mounted.getSnapshot()
    const view = getView(state, now)
    const notice = view.notice
    if (!isForeground() || session == null || notice?.id !== ownedNoticeId) ownedNoticeId = undefined
    const showNotice = mode === 'ready' && ownedNoticeId !== undefined
    snapshot = { mode, now, session, view, showNotice }
    for (const listener of listeners) listener()
  }

  function isForeground() {
    return pageActive && document.visibilityState === 'visible' && document.hasFocus()
  }

  function canClaim() {
    return overlayCount > 0 && isForeground() && mounted.getSnapshot() != null
  }

  function transition(action, guard) {
    if (lifecycle.signal.aborted) return false
    const previous = readShared()
    const now = Date.now()
    const eligible = action == null && mode === 'ready' && canClaim()
    if (guard && (mode !== 'ready' || !isForeground() || guard.session !== mounted.getSnapshot()
      || ownedNoticeId !== guard.id || previous.notice?.id !== guard.id || previous.notice.expiresAt <= now)) {
      publish(previous, now)
      return false
    }
    const next = action == null
      ? (mode === 'ready' ? advance(previous, now, eligible, rng) : previous)
      : applyAction(previous, action, now, rng)
    if (next === previous) {
      publish(previous, now)
      return false
    }
    if (mode !== 'memoryOnly') {
      try {
        browser.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch (error) {
        degrade('memoryOnly', error)
        if (action == null || guard) {
          publish(previous, now)
          return false
        }
      }
    }
    if (eligible && next.notice != null && next.notice.id !== previous.notice?.id) {
      ownedNoticeId = next.notice.id
    }
    publish(next, now)
    return true
  }

  async function run(action, guard) {
    if (lifecycle.signal.aborted) return false
    if (mode !== 'ready') return transition(action, guard)
    let entered = false
    try {
      return await locks.request(LOCK_NAME, { mode: 'exclusive', signal: lifecycle.signal }, () => {
        entered = true
        const changed = transition(action, guard)
        if (changed && guard?.onCommit) {
          try { guard.onCommit() } catch (error) {
            console.error('[dsh-side-exercise] Could not open the current sidebar tab', error)
          }
        }
        return changed
      })
    } catch (error) {
      if (lifecycle.signal.aborted) return false
      if (entered) {
        console.error('[dsh-side-exercise] Could not update the activity state', error)
        return false
      }
      degrade('lockFailed', error)
      return transition(action, guard)
    }
  }

  function tick() {
    if (ticking || lifecycle.signal.aborted) return
    const now = Date.now()
    if (!pageActive || mode !== 'ready' || !needsAdvance(state, now, canClaim())) {
      publish(state, now)
      return
    }
    ticking = true
    void run().finally(() => { ticking = false })
  }

  function onStorage(event) {
    if (event.key !== STORAGE_KEY && event.key !== null) return
    publish(readShared(), Date.now())
    tick()
  }

  function onPageHide() {
    pageActive = false
    publish(state, Date.now())
  }

  function refresh() {
    publish(readShared(), Date.now())
    tick()
  }

  function onPageShow() {
    pageActive = true
    refresh()
  }

  function onBlur() { publish(state, Date.now()) }

  function onSessionChange() {
    publish(state, Date.now())
    tick()
  }

  publish(readShared(), Date.now())
  const unsubscribeSession = mounted.subscribe(onSessionChange)
  const { signal } = lifecycle
  browser.addEventListener('storage', onStorage, { signal })
  browser.addEventListener('focus', refresh, { signal })
  browser.addEventListener('blur', onBlur, { signal })
  browser.addEventListener('pageshow', onPageShow, { signal })
  browser.addEventListener('pagehide', onPageHide, { signal })
  document.addEventListener('visibilitychange', refresh, { signal })
  const timer = browser.setInterval(tick, 1000)

  return {
    getSnapshot: () => snapshot,
    subscribe(listener) {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },
    mountOverlay() {
      overlayCount++
      tick()
      return () => { overlayCount-- }
    },
    dispatch(action) { return run(action) },
    respond(action, id, session, onCommit) { return run(action, { id, session, onCommit }) },
    status() {
      return {
        coordination: mode,
        secureContext: browser.isSecureContext,
        foreground: isForeground(),
        hasSession: mounted.getSnapshot() != null,
        minuteInterval: snapshot.view.debugInterval === true,
      }
    },
    dispose() {
      lifecycle.abort()
      browser.clearInterval(timer)
      unsubscribeSession()
      listeners.clear()
    },
  }
}
