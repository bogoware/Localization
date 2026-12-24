// The threads of the opening: from the type name to the file that holds the sentence, and from each property to its word.
// The first never moves; the other two trade places when the language does. The page and its script draw them alike.
import { route, type Point } from '@mrbogomips/components/line/drawing';
import type { Property } from './messages';

export type Thread = 'key' | Property;
export type Shape = 'wide' | 'tall';

/** The rows of the class: its name, then its properties. */
const OUT: Readonly<Record<Thread, number>> = { key: 0, Sender: 1, File: 2 };

/* Side by side: the sentence starts one row below the file's name. The middle of the drawing is at 0. */
export const WIDE = { row: 68, rows: 5, first: 1, weight: 8 } as const;
const BEND: Readonly<Record<Property, number>> = { Sender: -38, File: 38 };

/* One above the other: each thread comes out to a lane of its own at the left, and goes back in at its row. */
export const TALL = { row: 44, rows: 9.5, first: 5.5, file: 4.5, width: 68, weight: 6 } as const;
const LANE: Readonly<Record<Thread, number>> = { key: 10, Sender: 28, File: 46 };

const RADIUS = 26;
/** Far enough to pass the ends of the drawing, which the page cuts. */
export const FAR = 1200;

/**
 * The way of a thread into `place`, a row of the sentence, whole or on its way to another. `from` and `to` are its ends
 * across the page.
 */
export function wayOf(shape: Shape, thread: Thread, place: number, from: number = -FAR, to: number = FAR): string {
  if (shape === 'wide') {
    const [y0, y1] = [(OUT[thread] + 0.5) * WIDE.row, (thread === 'key' ? 0.5 : WIDE.first + place + 0.5) * WIDE.row];
    const bend = thread === 'key' ? 0 : BEND[thread];
    return route([[from, y0], [bend, y0], [bend, y1], [to, y1]], RADIUS);
  }
  const [y0, y1] = [(OUT[thread] + 0.5) * TALL.row, ((thread === 'key' ? TALL.file : TALL.first + place) + 0.5) * TALL.row];
  const points: Point[] = [[TALL.width, y0], [LANE[thread], y0], [LANE[thread], y1], [TALL.width, y1]];
  return route(points, 16);
}
