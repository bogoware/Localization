// The stairs of the answers: one line comes in from the edge of the page, goes down a step for each place that has
// nothing to say, and goes out to the reader from the first that has. Below it the way not taken is dotted.
import { route, type Point } from '@mrbogomips/components/line/drawing';

export interface Stairs {
  readonly name: 'wide' | 'mid' | 'tall' | 'small';
  /** The height and the depth of a step. */
  readonly rise: number;
  readonly tread: number;
  readonly radius: number;
  readonly weight: number;
}

export const STAIRS: readonly Stairs[] = [
  { name: 'wide', rise: 96, tread: 64, radius: 22, weight: 8 },
  { name: 'mid', rise: 96, tread: 36, radius: 18, weight: 8 },
  { name: 'tall', rise: 148, tread: 18, radius: 8, weight: 6 },
  { name: 'small', rise: 216, tread: 12, radius: 6, weight: 6 },
];

const FAR = 2600;

export const levelOf = ({ rise }: Stairs, step: number): number => (step + 1) * rise - 8;
/** Where the ring of a step stands on it. */
export const ringOf = (stairs: Stairs, step: number): Point => [(step + 0.5) * stairs.tread, levelOf(stairs, step)];

/** Down to `step`, then out to the right. */
export function wayTo(stairs: Stairs, step: number, from: number = -FAR, to: number = FAR): string {
  const points: Point[] = [[from, levelOf(stairs, 0)]];
  for (let i = 1; i <= step; i += 1) points.push([i * stairs.tread, levelOf(stairs, i - 1)], [i * stairs.tread, levelOf(stairs, i)]);
  return route([...points, [to, levelOf(stairs, step)]], stairs.radius);
}
