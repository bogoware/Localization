// The stairs of the answers: a switch gives a step something to say, or takes it away, and the line is drawn again.
import { all, one } from '@mrbogomips/components/line/dom';
import { animate } from '@mrbogomips/components/line/travel';
import { ringOf, STAIRS, wayTo } from './stairs';

/** What a step takes, and what the way out of the last one does. */
const STEP_MS = 330;
const OUT_MS = 800;

export function initStairs(host: HTMLElement, onceSeen: (element: Element, threshold: number, run: () => void) => void): void {
  const steps = all('[data-step]', host);
  const switches = all<HTMLButtonElement>('[data-switch]', host);
  const said = one('[data-answer]', host)!;
  const drawings = STAIRS.map((stairs) => ({ stairs, svg: one<SVGSVGElement>(`[data-stairs-shape="${stairs.name}"]`, host)! }));
  let stop = (): void => {};

  const answering = (): number => {
    const first = switches.findIndex((button) => button.getAttribute('aria-checked') === 'true');
    return first < 0 ? steps.length - 1 : first;
  };

  /** The line comes in from the edge of the page behind the dot, which stops at the step that answers; then it goes out. */
  const draw = (step: number): void => {
    stop();
    const shown = drawings.find(({ svg }) => svg.getBoundingClientRect().width > 0);
    for (const { stairs, svg } of drawings) one('[data-way]', svg)!.setAttribute('d', wayTo(stairs, step));
    if (!shown) return;
    const { stairs, svg } = shown;
    const [way, dot] = [one<SVGPathElement>('[data-way]', svg)!, one<SVGCircleElement>('[data-dot]', svg)!];
    const { a, e } = svg.getScreenCTM()!;
    const [left, right] = [-e / a, (innerWidth - e) / a];
    way.setAttribute('d', wayTo(stairs, step, left, right));
    const length = way.getTotalLength();
    const halt = length - (right - ringOf(stairs, step)[0]);
    const reveal = (drawn: number): void => way.setAttribute('stroke-dasharray', `${drawn} ${length + 40}`);
    const goOut = (): void => {
      stop = animate(OUT_MS, (share) => reveal(halt + (length - halt) * share), () => {
        way.removeAttribute('stroke-dasharray');
        way.setAttribute('d', wayTo(stairs, step));
      });
    };
    stop = animate(500 + step * STEP_MS, (share) => {
      const { x, y } = way.getPointAtLength(halt * share);
      dot.setAttribute('cx', String(x));
      dot.setAttribute('cy', String(y));
      reveal(halt * share);
    }, goOut);
  };

  const update = (): number => {
    const step = answering();
    steps.forEach((item, i) => {
      item.classList.toggle('is-answer', i === step);
      item.classList.toggle('is-off', switches[i]?.getAttribute('aria-checked') === 'false');
    });
    return step;
  };

  for (const button of switches) {
    button.addEventListener('click', () => {
      button.setAttribute('aria-checked', String(button.getAttribute('aria-checked') !== 'true'));
      const step = update();
      said.textContent = `${host.dataset.status} ${one('.step__name', steps[step]!)!.textContent}. ${one('.step__says', steps[step]!)!.textContent}`;
      draw(step);
    });
  }
  onceSeen(host, 0.2, () => draw(answering()));
}
