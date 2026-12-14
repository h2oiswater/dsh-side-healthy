import { createElement as h, Fragment, useEffect, useSyncExternalStore } from 'react'
import { activityMessages } from './activities.js'
import { createBrowserState } from './browser-state.js'
import { coverStyles } from './cover-art.js'
import { Panel, Reminder, panelMessages } from './panel.js'
import styles from './styles.css'
import zh from './locale/zh.json'
import en from './locale/en.json'

const ID = 'dsh-side-exercise'
const KIND = 'side-exercise'
const NS = 'sideExercise'
const TAB_SLOT = 'sidebar.right.pane.tab'
const OVERLAY_SLOT = 'shell.overlay'
const DEBUG_API = 'dshSideExerciseDebug'

const messages = {
  zh: {
    ...panelMessages.zh,
    ...activityMessages.zh,
    ...zh.meta,
    guideDescription: '短走或跟做工位动作',
    noLocks: '此页面没有 Web Locks，自动提醒已停用。手动活动可用，多窗同时操作可能覆盖彼此的更改。',
    lockFailed: '无法取得跨窗口锁，自动提醒已停用。手动活动可用，多窗同时操作可能覆盖彼此的更改。',
    memoryOnly: '此页面无法保存本机状态，自动提醒已停用。手动活动只在当前页面有效。',
  },
  en: {
    ...panelMessages.en,
    ...activityMessages.en,
    ...en.meta,
    guideDescription: 'Take a short walk or follow a desk exercise',
    noLocks: 'Web Locks are unavailable, so automatic reminders are disabled. You can still take a break manually. Changes made in different windows at the same time may overwrite one another.',
    lockFailed: 'The shared lock failed, so automatic reminders are disabled. You can still take a break manually. Changes made in different windows at the same time may overwrite one another.',
    memoryOnly: 'Local storage is unavailable, so automatic reminders are disabled. Manual breaks are kept only on this page.',
  },
}

export const inject = ['slots', 'locale', 'sidebarRight', 'sidebarRightTabs']

function GuideIcon({ size = 20, className }) {
  return h('svg', {
    width: size, height: size, viewBox: '0 0 36 36', className,
    fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round',
    'aria-hidden': true,
  }, h('circle', { cx: 21, cy: 9, r: 2.4 }), h('path', { d: 'm11 18 4-4 4 1 4 5h4m-8-5-3 8-5 5m5-5 5 3 2 4' }))
}

export function apply(ctx) {
  const { mounted } = ctx.sidebarRight
  let runtime
  ctx.effect(() => {
    runtime = createBrowserState(window, mounted)
    return runtime.dispose
  }, `${ID}: browser state`)

  ctx.effect(() => {
    const debug = Object.freeze({
      status: runtime.status,
      setMinuteInterval(enabled) {
        if (typeof enabled !== 'boolean') throw new TypeError('Pass true or false')
        return runtime.dispatch({ type: 'debugInterval', enabled })
      },
    })
    window[DEBUG_API] = debug
    return () => { if (window[DEBUG_API] === debug) delete window[DEBUG_API] }
  }, `${ID}: developer console`)

  ctx.effect(() => ctx.locale.register(NS, messages), `${ID}: dictionaries`)
  const translate = ctx.locale.bind(NS)

  function ActivityPanel({ t }) {
    const { view, now, mode } = useSyncExternalStore(runtime.subscribe, runtime.getSnapshot)
    return h(Panel, {
      view, now, dispatch: runtime.dispatch, t, language: ctx.locale.getSnapshot().active,
      coordinationMessage: mode === 'ready' ? undefined : t(mode),
    })
  }

  function ReminderOverlay({ t }) {
    useEffect(runtime.mountOverlay, [])
    const { view, now, session, showNotice } = useSyncExternalStore(runtime.subscribe, runtime.getSnapshot)
    let reminder = null
    let announcement = ''
    if (showNotice && view.notice) {
      const { id, card } = view.notice
      announcement = t(`activity-${card}-prompt`)
      reminder = h(Reminder, {
        key: id,
        view, now, t, language: ctx.locale.getSnapshot().active,
        dispatch: action => runtime.respond({ ...action, id }, id, session),
        onStart: () => runtime.respond({ type: 'start', id }, id, session, () => ctx.sidebarRight.openTab(KIND)),
      })
    }
    return h(Fragment, null,
      h('style', null, `${styles}\n${coverStyles}`),
      h('span', {
        role: 'status',
        style: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clipPath: 'inset(50%)' },
      }, announcement),
      reminder,
    )
  }

  ctx.effect(() => ctx.sidebarRightTabs.register({
    id: ID,
    kind: KIND,
    priority: 'extension',
    title: () => translate('title'),
    guide: [{
      id: 'activity',
      order: 45,
      title: () => translate('title'),
      description: () => translate('guideDescription'),
      icon: GuideIcon,
    }],
  }), `${ID}: tab type`)

  ctx.effect(() => ctx.slots.inject(TAB_SLOT, () => ctx.slots.register({
    name: TAB_SLOT, key: ID, locale: NS,
  }, ActivityPanel)), `${ID}: right sidebar tab`)

  ctx.effect(() => ctx.slots.inject(OVERLAY_SLOT, () => ctx.slots.register({
    name: OVERLAY_SLOT, id: `${ID}.reminder`, locale: NS,
  }, ReminderOverlay)), `${ID}: reminder overlay`)
}
