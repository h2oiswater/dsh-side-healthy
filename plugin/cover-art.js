import { createElement as h } from 'react'
import coverStyles from './cover-art.css'

export { coverStyles }

const ink = '#0a211b'
const pine = '#102c25'
const grove = '#153b30'
const jade = '#296050'
const fern = '#6ba382'
const mint = '#abceb2'
const citron = '#ddfa62'
const chalk = '#edf4d8'

function shape(d, fill) {
  return h('path', { d, fill })
}

function line(d, stroke, strokeWidth, attrs) {
  return h('path', { d, fill: 'none', stroke, strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round', ...attrs })
}

function head(x, y, angle = 0) {
  return h('g', { transform: `translate(${x} ${y}) rotate(${angle})` },
    shape('M-11 11C-19 4-17-10-10-15-2-23 13-18 15-6l4 7-5 2-1 7c-1 4-6 6-12 4l-2 7-11-3Z', mint),
    shape('M-12 10C-23 3-20-12-10-17 1-23 12-18 15-11c-5-1-9 1-13 5-3-3-8-2-9 2-1 2 .5 5 2 6l-5 6Z', ink),
    line('M-16-10c5-7 14-9 21-6', fern, 1.7),
  )
}

function heroBackdrop() {
  return h('g', null,
    shape('M130 83 274 0h206v265l-123-10Z', grove),
    shape('M205 63 313 0h70L244 80Z', '#1c4939'),
    shape('M190 186 335 92l145 18v190H297Z', '#12342a'),
    line('M-36 225 246 60c77-45 145-29 161 15 15 42-24 77-77 101L95 308', '#23523f', 56),
    line('M-36 224 245 59c76-45 146-30 162 15 15 41-24 77-77 101L95 308', '#57836a', 1.2),
    line('M-41 241 254 70c66-38 124-28 136 9 11 32-21 60-67 82L73 308', '#45745d', 1.2),
    line('M-46 205 234 42c86-50 169-31 188 22 19 56-29 97-83 122L129 308', '#45745d', 1.2),
    line('M131 155 253 84c64-36 117-30 127 1', '#99ba7f', 2),
    line('M139 150 253 84c56-32 103-31 121-7', citron, 3, { className: 'dsh-exercise-cover-sweep', pathLength: 100 }),
    line('M437 42 492 10M446 52l43-25M433 183l51-29', '#37654f', 2),
    line('M185 96l22-13m-5 24 21-12m-10 22 23-13m160 106 22-13m-17 21 23-13', '#6f9477', 2),
    shape('M448 70l7-14 2 11 11 3-13 4-5 13-3-12-10-3Z', citron),
    shape('M247 128l3-8 3 6 7 2-8 2-3 7-2-7-6-2Z', fern),
    shape('M0 209 147 124 85 210 0 259Z', '#14342a'),
    shape('M0 241 101 216 193 261 344 250 480 259v41H0Z', '#0d271f'),
  )
}

function heroFigure() {
  return h('g', { transform: 'translate(251 35) scale(.97)' },
    h('ellipse', { cx: 91, cy: 201, rx: 82, ry: 6, fill: ink, opacity: 0.4 }),
    line('M98 74 120 79 150 53', fern, 16),
    line('M151 53l6-6', mint, 12),
    line('M85 113 60 144 15 147', fern, 19),
    shape('M18 138 9 138 1 153c-3 7 4 10 9 5l14-12Z', chalk),
    line('M1 154c1 4 5 6 9 4l13-11', jade, 2),
    shape('M86 103c14-2 28 8 41 20l17 15c5 4 6 10 2 16l-28 35-18-12 22-32-41-15c-9-7-8-21 5-27Z', '#37715a'),
    shape('M114 179 124 186l-2 8 15 6c5 2 4 8-2 8l-30-4c-4-.6-6-4-4-8l4-12Z', chalk),
    line('M103 201c8 4 21 4 34 5', jade, 2),
    shape('M83 107c10-5 17-1 27 5l17 12-10 16-18-8-13 8-21-14Z', ink),
    shape('M93 52c7-4 17-2 22 3l6 8-14 25-8 26-35 9c-5-10-4-18 0-26l12-29c4-8 10-13 17-16Z', citron),
    shape('M84 60C74 72 67 97 64 112l19 4 9-25 16-28-8-10Z', '#bfd74d'),
    line('M65 115c11 0 21-2 33-7', '#9dbd42', 2),
    line('M88 67 74 82 49 75', mint, 14),
    shape('M84 58c6-3 12 0 14 5l-8 16-19-8c3-7 7-11 13-13Z', citron),
    line('M49 75l-7-2', chalk, 10),
    head(115, 39, 27),
    line('M105 59 113 66', ink, 1.6),
  )
}

function activityBackdrop() {
  return h('g', null,
    shape('M0 0h480v39L0 237Z', grove),
    shape('M110 300 480 164v136Z', '#12382c'),
    line('M-26 221 192 73c45-30 98-34 130-17 45 24 42 62-10 96L75 309', '#1f4a3b', 30),
    line('M-26 221 192 73c45-30 98-34 130-17 45 24 42 62-10 96L75 309', '#527760', 1.3),
    line('M-31 237 201 83c39-26 84-31 113-16 36 19 31 49-12 78L57 308', '#3e6651', 1.3),
    line('M139 128 207 83c30-20 60-24 84-21', '#92aa71', 1.5),
    line('M149 155l23-15m-10 26 23-15m104 55 33-22m-21 29 33-22', '#648d70', 2),
    shape('M311 88l4-10 3 8 9 3-10 3-3 10-3-9-8-3Z', citron),
    h('ellipse', { cx: 241, cy: 241, rx: 71, ry: 6, fill: ink, opacity: 0.55 }),
  )
}

function walkFigure() {
  return h('g', { transform: 'translate(179 51)' },
    line('M71 58 87 79l21-13', fern, 12),
    line('M66 113 48 146l-27 29', fern, 16),
    shape('M20 168 28 174l-7 15c-2 5-11 3-10-2l3-10Z', mint),
    line('M71 114 85 149l29 30', mint, 18),
    shape('M102 169 114 168l7 11 10 4c5 2 2 8-3 8h-22l-7-9Z', chalk),
    shape('M53 100 80 101l4 26-23 4-15-9Z', ink),
    shape('M59 46c6-4 15-4 22 1l8 11-8 22-2 25-29 3c-4-4-6-8-4-15l5-30c1-7 3-13 8-17Z', citron),
    line('M62 58 43 78 29 85', mint, 12),
    shape('M61 47c6 0 10 5 9 10l-9 13-16-8 7-10Z', citron),
    line('M29 85l-4 3', chalk, 8),
    head(76, 29, 10),
  )
}

function upperFigure() {
  return h('g', { transform: 'translate(155 53)' },
    shape('M65 51c13-9 34-9 46-1l19 13-8 28-14-3 3 58H62l3-58-19 5-9-23Z', citron),
    shape('M65 106c10 7 29 12 46 6l1 31H61Z', '#bfd74d'),
    shape('M62 142h50l8 40H51Z', ink),
    line('M115 65 126 86l-43 24', fern, 15),
    line('M54 71 64 90l57-20', mint, 16),
    line('M119 70l9-1M83 110l-8 2', chalk, 10),
    shape('M47 63 60 55l12 15-16 15-12-12Z', citron),
    head(89, 29, -9),
    line('M20 78c1 19 10 29 20 33m-9 1 9-1-2-8m104-51c11 6 17 15 17 24m-5-6 5 6 6-6', fern, 2),
  )
}

function seatedFigure() {
  return h('g', { transform: 'translate(160 54)' },
    line('M33 77l11 54h53m-48 0-8 56m45-56 9 56', fern, 6),
    line('M33 77h17m-3 54h55', mint, 6),
    line('M79 119 99 139l14 42', fern, 15),
    line('M113 181h14', mint, 9),
    line('M76 120 110 108l25 41', mint, 17),
    shape('M133 140l10 5 4 9 12 4c3 2 2 6-2 6h-17c-3 0-5-2-6-4l-8-12Z', chalk),
    shape('M62 105c12 1 22 0 33-4l14-1 7 16-31 14c-11 4-28 2-31-7Z', ink),
    shape('M68 46c14-3 25 5 26 17 1 9-5 23-6 31l-1 20-33-1 2-42c1-13 3-21 12-25Z', citron),
    line('M73 61 78 81 95 89', mint, 14),
    line('M95 89l8 1', chalk, 9),
    head(82, 31, 7),
    line('M126 106V82m-6 6 6-6 6 6', fern, 2),
  )
}

function standingFigure() {
  return h('g', { transform: 'translate(171 46)' },
    line('M83 62 102 80l18-4', fern, 13),
    line('M76 120 71 155l-8 31', fern, 16),
    line('M63 186l-14 6', mint, 10),
    line('M83 120 91 155l-2 29', mint, 17),
    shape('M81 178l13 1 6 8 12 1c6 1 6 7 0 8l-26 1c-4 0-7-3-6-7Z', chalk),
    shape('M63 102 92 101l10 25-9 14-35-7Z', ink),
    shape('M67 48c8-4 16-4 23 2l7 14-4 17 2 28H61l-2-35c0-12 2-21 8-26Z', citron),
    line('M69 62 49 84l-18-10', mint, 13),
    line('M31 74l-6-4m94 6 7-2', chalk, 8),
    shape('M67 50c5 1 9 5 8 10l-9 16-15-9 8-12Z', citron),
    head(78, 31),
    line('M35 164v-22m-6 6 6-6 6 6', fern, 2),
  )
}

const figures = new Map([
  ['walk', walkFigure],
  ['upper', upperFigure],
  ['seated', seatedFigure],
  ['standing', standingFigure],
])

export function CoverArtwork({ variant = 'hero', className } = {}) {
  const figure = figures.get(variant)
  return h('svg', {
    className: className ? `dsh-exercise-artwork ${className}` : 'dsh-exercise-artwork',
    viewBox: '0 0 480 300',
    preserveAspectRatio: figure ? 'xMidYMid slice' : 'xMaxYMid slice',
    'aria-hidden': true,
    focusable: false,
  },
    h('rect', { width: 480, height: 300, fill: pine }),
    figure ? activityBackdrop() : heroBackdrop(),
    figure ? figure() : heroFigure(),
  )
}
