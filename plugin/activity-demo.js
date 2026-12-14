import { createElement as h, useEffect, useState } from 'react'
import styles from './activity-demo.css'

const durationMs = 12_000
const forward = [0, 1, 2]
const bothSides = [0, 1, 0, 2, 0]
const returnToStart = [0, 1, 2, 1, 0]

function path(d, kind = 'line') {
  return h('path', { d, className: `dsh-exercise-pose-${kind}` })
}

function head(cx, cy) {
  return h('ellipse', { cx, cy, rx: 9, ry: 11, className: 'dsh-exercise-pose-body' })
}

function eyes(x, y) {
  return path(`M${x} ${y}h.6m5.4 0h.6`, 'face')
}

function floor() {
  return path('M9 96h70', 'guide')
}

function sideChair() {
  return path('M21 56l4 20h23m-22 0-2 20m19-20 4 20', 'support')
}

function frontChair() {
  return path('M27 55v21m34-21v21M23 76h42m-37 0-3 20m35-20 3 20', 'support')
}

function upperBody() {
  return h('g', null,
    path('M39 40c-8 0-14 4-17 11l7 3 2 27h26l2-27 7-3c-3-7-9-11-17-11Z', 'body'),
    path('M22 51l-4 30m48-30 4 30', 'limb'),
  )
}

function profileFace(x, y) {
  return h('g', { transform: `translate(${x} ${y})` },
    path('M-4 10c-5-2-7-8-5-14 1-5 6-8 11-7 5 0 8 4 9 9l4 5h-4l-1 4c-1 4-4 5-8 4Z', 'body'),
    path('M6-1h.8', 'face'),
  )
}

function chinTuck(frame) {
  const x = frame === 1 ? 41 : 48
  return [
    path('M47 42V22m17 13h10', 'reference'),
    path('M39 48 37 65l2 21h16l1-26c0-7-2-10-6-12Z', 'body'),
    path(`M42 49 42 44 41 41M49 49 49 44 ${x + 2} 41`),
    profileFace(x, 32),
    path('M49 59 48 72 50 83', 'limb'),
    frame === 1 && path('M32 31H19m5-5-5 5 5 5', 'arrow'),
    frame === 2 && path('M17 31h13m-5-5 5 5-5 5', 'arrow'),
  ]
}

function neckTurn(frame) {
  const direction = [0, -1, 1][frame]
  const faceX = 44 + direction * 4
  return [
    upperBody(),
    path('M40 33v7m8-7v7'),
    h('g', { transform: `translate(${direction * 2} 0)` }, head(44, 24)),
    eyes(faceX - 3, 22),
    path(`M${faceX} 24l${direction * 2} 4h${direction ? -direction * 2 : 1}`, 'face'),
    direction !== 0 && h('g', { transform: `translate(44 0) scale(${-direction} 1)` },
      path('M-12 18q-8 0-13 6m1-6-1 6 6-1', 'arrow')),
  ]
}

function neckSide(frame) {
  const direction = [0, -1, 1][frame]
  return [
    upperBody(),
    path('M30 44h28', 'reference'),
    h('g', { transform: `rotate(${direction * 20} 44 40)` },
      path('M40 33v7m8-7v7'), head(44, 24), eyes(41, 22), path('M42 29h4', 'face')),
    direction !== 0 && h('g', { transform: `translate(44 0) scale(${direction} 1)` },
      path('M13 18q7 3 10 12m-6-3 6 3 2-6', 'arrow')),
  ]
}

function scapular(frame) {
  const squeeze = frame === 1
  const blade = squeeze ? 'M7 52 4 60l3 4' : 'M13 52 9 60l4 4'
  return [
    upperBody(),
    path('M40 33v7m8-7v7'),
    head(44, 24),
    path('M44 45v28', 'reference'),
    h('g', { transform: 'translate(44 0)' }, path(blade, 'joint')),
    h('g', { transform: 'translate(44 0) scale(-1 1)' }, path(blade, 'joint')),
    squeeze && path('M23 48h13m-4-4 4 4-4 4m29-4H52m4-4-4 4 4 4', 'arrow'),
    frame === 2 && path('M36 48H23m4-4-4 4 4 4m25-4h13m-4-4 4 4-4 4', 'arrow'),
  ]
}

function crossArm(frame) {
  return [
    path('M39 40c-7 0-14 4-16 10l6 3 2 28h26l2-28 6-3c-2-6-9-10-16-10Z', 'body'),
    path('M40 33v7m8-7v7'), head(44, 24), eyes(41, 22),
    frame === 0 ? path('M23 50l-3 15-2 16m47-31 3 15 2 16', 'limb') :
      h('g', { transform: frame === 2 ? 'translate(88 0) scale(-1 1)' : undefined },
        path('M23 51 45 53 66 54', 'active'),
        path('M65 51 62 71 39 56', 'limb'),
        h('circle', { cx: 39, cy: 54, r: 2, className: 'dsh-exercise-pose-body' }),
      ),
  ]
}

function seatedTwist(frame) {
  const direction = [0, -1, 1][frame]
  const turn = direction * 4
  const chest = `translate(${turn} 0) scale(${direction === 0 ? 1 : 0.86} 1)`
  return [
    floor(), frontChair(),
    path('M35 73 31 80l-2 14h-6m30-21 4 7 2 14h6', 'limb'),
    path('M34 69h20l2 9H32Z', 'body'),
    h('g', { transform: `translate(44 0) ${chest} translate(-44 0)` },
      path('M40 36v5m8-5v5'), head(44, 27), eyes(41 + turn, 25),
      path('M40 41c-8 0-14 5-15 12l5 12 5 5h18l5-5 5-12c-1-7-7-12-15-12Z', 'body'),
      path('M28 51 34 59 53 47m7 4-6 8-18-11', 'active'),
    ),
    direction !== 0 && h('g', { transform: `translate(44 0) scale(${direction} 1)` },
      path('M9 66c10-1 16-5 20-11m-6 1 6-1-1 6', 'arrow')),
  ]
}

function sideSeatUpperBody() {
  return [
    path('M43 43 41 48m8-5v5'), profileFace(44, 33),
    path('M42 47c-6 1-7 6-7 13v12l15 4 1-14c2-8-1-15-9-15Z', 'body'),
    path('M43 53 42 65 35 73', 'limb'),
  ]
}

function seatedMarch(frame) {
  return [
    floor(), sideChair(),
    path(frame === 2 ? 'M45 73 59 67 63 86l6 1' : 'M45 73 62 75 64 95h8', frame === 2 ? 'active' : 'rear-limb'),
    path(frame === 1 ? 'M43 74 61 66 64 87l7 1' : 'M43 74 57 78 55 94h9', frame === 1 ? 'active' : 'limb'),
    ...sideSeatUpperBody(),
    frame !== 0 && path('M74 68V54m-5 5 5-5 5 5', 'arrow'),
  ]
}

function ankleFlex(frame) {
  const foot = ['M73 86l4-4 4 1', 'M73 86l9 5', 'M73 86l-2-10 3-3'][frame]
  return [
    floor(), sideChair(),
    path('M45 73 57 76 54 95h7', 'rear-limb'),
    path('M43 74 60 76 73 86', 'limb'),
    path(foot, frame === 0 ? 'limb' : 'active'),
    ...sideSeatUpperBody(),
    frame === 1 && path('M78 77q5 2 6 8m-5-2 5 2 2-5', 'arrow'),
    frame === 2 && path('M82 84q3-6-1-11m-1 5 1-5 5 2', 'arrow'),
  ]
}

function sitStand(frame) {
  const hips = [[41, 74], [44, 66], [55, 59]][frame]
  const shoulder = [[42, 49], [56, 44], [54, 34]][frame]
  const knee = [[59, 78], [60, 77], [55, 76]][frame]
  return [
    floor(), sideChair(),
    path(`M${hips} ${knee} 55 94h10`, 'limb'),
    path(`M${hips} ${shoulder}`, 'active'),
    path(`M${shoulder} ${shoulder[0] + 4} ${shoulder[1] + 12} ${shoulder[0] + 11 - frame * 3} ${shoulder[1] + 23}`, 'limb'),
    profileFace(shoulder[0] + 2, shoulder[1] - 15),
    frame === 1 && path('M74 58q6-8 6-17m-4 5 4-5 4 5m-15 7 5 5 6-1', 'arrow'),
  ]
}

const demos = new Map([
  ['chin-tuck', [chinTuck, forward]],
  ['neck-turn', [neckTurn, bothSides]],
  ['neck-side', [neckSide, bothSides]],
  ['scapular', [scapular, forward]],
  ['cross-arm', [crossArm, bothSides]],
  ['seated-twist', [seatedTwist, bothSides]],
  ['seated-march', [seatedMarch, bothSides]],
  ['ankle-flex', [ankleFlex, forward]],
  ['sit-stand', [sitStand, returnToStart]],
])

function DemoPlayback({ draw, sequence, t }) {
  const [playback, setPlayback] = useState(null)
  const playing = Number.isInteger(playback)
  const replay = playback === 'ended'

  useEffect(() => {
    if (!playing) return
    // Static SVGs with timed highlighting also work for reduced-motion users.
    const frameMs = durationMs / sequence.length
    const timers = sequence.slice(1).map((frame, index) =>
      setTimeout(() => setPlayback(frame), frameMs * (index + 1)))
    timers.push(setTimeout(() => setPlayback('ended'), durationMs))
    return () => timers.forEach((timer) => clearTimeout(timer))
  }, [playing, sequence])

  return h('div', { className: 'dsh-exercise-pose-demo' },
    h('style', null, styles),
    h('div', { className: 'dsh-exercise-pose-stage', 'aria-hidden': true },
      [0, 1, 2].map((frame) => h('div', {
        key: frame, className: 'dsh-exercise-pose-frame', 'data-current': playback === frame,
      }, h('svg', { viewBox: '0 6 88 98', focusable: 'false' }, ...draw(frame)))),
    ),
    h('div', { className: 'dsh-exercise-demo-control' },
      h('button', {
        type: 'button', className: 'dsh-exercise-button',
        onClick: () => setPlayback(playing ? 'ended' : 0),
      },
      h('span', { className: 'dsh-exercise-pose-symbol', 'data-playing': playing, 'aria-hidden': true }),
      t(playing ? 'demoStop' : replay ? 'demoReplay' : 'demoPlay')),
      h('span', { className: 'dsh-exercise-hint' }, t('demoDetails')),
    ),
  )
}

export function ActivityDemo({ card, t }) {
  const id = typeof card === 'string' ? card : card?.id
  const demo = demos.get(id)
  if (!demo) return null
  const [draw, sequence] = demo
  return h(DemoPlayback, { key: id, draw, sequence, t })
}
