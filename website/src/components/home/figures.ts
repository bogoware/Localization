// The small drawings beside what else the library does: the line, doing the same thing as the text.
import { ALT, GHOST, box, path, run, stop } from '@mrbogomips/components/line/drawing';

const THIN = 'ln ln--alt ln--mid';

export const REST_FIGURES: readonly string[] = [
  // A message inside a message: a smaller line of the same shape stands in the larger one.
  run([[-20, 74], [40, 74], [40, 14], [140, 14], [140, 74], [200, 74]], 18) + run([[66, 74], [66, 42], [114, 42], [114, 74]], 14, THIN),
  // Another wording: the line that comes later takes the place of the first.
  path('M-20 66 H70', ALT) + path('M96 66 H200', GHOST) + run([[-20, 22], [84, 22], [84, 66], [200, 66]], 20) + stop(40, 66, 9, 'st st--alt'),
  // A note: dotted, right above its sentence.
  path('M46 26 H134', GHOST) + path('M-20 60 H200') + stop(46, 60, 9),
  // Data that stays data: the line goes around it.
  run([[-20, 74], [44, 74], [44, 14], [136, 14], [136, 74], [200, 74]], 18) + box(74, 44, 32, 32, 'raw'),
  // A missing translation: a gap, with a ring around it.
  path('M-20 44 H58') + path('M122 44 H200') + stop(90, 44, 20, 'st st--alt'),
  // A test without files: one short line, whole.
  path('M44 44 H136') + stop(44, 44, 10) + stop(136, 44, 10),
].map((body) => `<svg class="fig" viewBox="0 0 180 88" style="--fw:8" aria-hidden="true">${body}</svg>`);
