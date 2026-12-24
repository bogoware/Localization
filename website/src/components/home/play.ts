// The reader's hand on the home. What the page says without scripts is the state that each part starts from.
import { all, one } from '@mrbogomips/components/line/dom';
import { animate, travel } from '@mrbogomips/components/line/travel';
import { initStairs } from './play-stairs';
import type { Property } from './messages';
import { wayOf, type Shape } from './threads';

const MORPH_MS = 700;
const THREAD_MS = 900;
const EVERY_MS = 4600;
const FATE_MS = 900;
const REPLY_MS = 1300;
const PROPERTIES: readonly Property[] = ['Sender', 'File'];

type Places = Record<Property, number>;

const isShown = (element: Element): boolean => element.getBoundingClientRect().width > 0;

/** Calls back each time the element comes into view or leaves it. */
function whileSeen(element: Element, threshold: number, change: (visible: boolean) => void): void {
  new IntersectionObserver((entries) => change(entries.at(-1)!.isIntersecting), { threshold }).observe(element);
}

function onceSeen(element: Element, threshold: number, run: () => void): void {
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some(({ isIntersecting }) => isIntersecting)) return;
    observer.disconnect();
    run();
  }, { threshold });
  observer.observe(element);
}

const press = (buttons: readonly HTMLButtonElement[], pressed: HTMLButtonElement): void => {
  for (const button of buttons) button.setAttribute('aria-pressed', String(button === pressed));
};

/* ---------- the opening: the threads follow the sentence ---------- */

function initWeave(section: HTMLElement): void {
  const host = one('[data-weave]', section)!;
  const drawings = all<SVGSVGElement>('svg[data-shape]', host);
  const sentences = all('[data-sentence]', host);
  const buttons = all<HTMLButtonElement>('[data-culture]', section);
  const inputs = all<HTMLInputElement>('[data-value]', host);
  const placesIn = (sentence: HTMLElement): Places => JSON.parse(sentence.dataset.places!) as Places;
  let current = sentences.find((sentence) => sentence.classList.contains('is-on'))!;
  let places = placesIn(current);
  let stopMorph = (): void => {};
  let turn = 0;

  const shapeOf = (svg: SVGSVGElement): Shape => svg.dataset.shape as Shape;
  const drawThreads = (): void => {
    for (const svg of drawings) {
      for (const name of PROPERTIES) one(`[data-thread="${name}"]`, svg)!.setAttribute('d', wayOf(shapeOf(svg), name, places[name]));
    }
  };

  /** The centre of a ring, across the drawing, in the drawing's units. */
  const acrossOf = (svg: SVGSVGElement, ring: DOMRect, side: 'left' | 'right'): number => {
    const matrix = svg.getScreenCTM()!;
    const inset = (side === 'left' ? 1 : -1) * 0.675 * parseFloat(getComputedStyle(document.documentElement).fontSize);
    return ((side === 'left' ? ring.left : ring.right) + inset - matrix.e) / matrix.a;
  };

  /** Sends the dot from the class to the words, one property after the other. */
  const runDot = (names: readonly Property[], mine: number): void => {
    const [name, ...others] = names;
    const svg = drawings.find(isShown);
    if (!name || !svg || mine !== turn) return;
    const [track, dot] = [one<SVGPathElement>('[data-run]', svg)!, one<SVGCircleElement>('[data-dot]', svg)!];
    const shape = shapeOf(svg);
    const from = shape === 'wide' ? acrossOf(svg, one(`[data-out="${name}"]`, host)!.getBoundingClientRect(), 'right') : 0;
    const to = shape === 'wide' ? acrossOf(svg, one(`[data-fill="${name}"]`, current)!.getBoundingClientRect(), 'left') - 3 : 0;
    track.setAttribute('d', wayOf(shape, name, places[name], from, to));
    dot.toggleAttribute('hidden', false);
    travel(dot, track, 0, track.getTotalLength(), THREAD_MS, () => runDot(others, mine));
  };

  const speak = (culture: string): void => {
    const next = sentences.find((sentence) => sentence.dataset.sentence === culture)!;
    const [from, to] = [places, placesIn(next)];
    const mine = (turn += 1);
    current = next;
    for (const sentence of sentences) sentence.classList.toggle('is-on', sentence === next);
    press(buttons, buttons.find((button) => button.dataset.culture === culture)!);
    for (const svg of drawings) one('[data-dot]', svg)!.toggleAttribute('hidden', true);
    stopMorph();
    stopMorph = animate(MORPH_MS, (share) => {
      places = { Sender: from.Sender + (to.Sender - from.Sender) * share, File: from.File + (to.File - from.File) * share };
      drawThreads();
    }, () => runDot(PROPERTIES, mine));
  };

  // Each language once, back to the first, unless someone takes over.
  const cultures = buttons.map((button) => button.dataset.culture!);
  const start = cultures.indexOf(current.dataset.sentence!);
  const tour = [...cultures.slice(start + 1), ...cultures.slice(0, start + 1)];
  let visible = false;
  const timer = setInterval(() => {
    if (!visible || document.hidden) return;
    speak(tour.shift()!);
    if (tour.length === 0) clearInterval(timer);
  }, EVERY_MS);
  const takeOver = (): void => {
    clearInterval(timer);
    one('[data-says]', host)!.setAttribute('aria-live', 'polite');
  };
  whileSeen(host, 0.4, (now) => { visible = now; });
  onceSeen(host, 0.3, () => runDot(PROPERTIES, turn));

  for (const button of buttons) button.addEventListener('click', () => { takeOver(); speak(button.dataset.culture!); });
  for (const input of inputs) {
    const name = input.dataset.value as Property;
    input.readOnly = false;
    input.addEventListener('focus', takeOver);
    input.addEventListener('input', () => {
      input.style.width = `${Math.max(input.value.length, 1)}ch`;
      for (const word of all(`[data-fill="${name}"]`, host)) word.textContent = input.value;
      runDot([name], (turn += 1));
    });
  }
}

/* ---------- the slips: how far each one goes ---------- */

/** Drops a dot from the code to the stop where the slip ends. */
function dropDot(stop: HTMLElement): void {
  const way = stop.closest<HTMLElement>('.fate__way')!;
  let dot = one('.dot-html', stop);
  if (!dot) {
    dot = document.createElement('span');
    dot.className = 'dot-html dot-html--fate';
    dot.setAttribute('aria-hidden', 'true');
    stop.append(dot);
  }
  const height = stop.getBoundingClientRect().top - way.getBoundingClientRect().top + 30;
  dot.animate([{ transform: `translateY(${-height}px)` }, { transform: 'none' }], { duration: FATE_MS, easing: 'cubic-bezier(.62, .02, .2, 1)' });
}

function initSlips(host: HTMLElement): void {
  const buttons = all<HTMLButtonElement>('[data-slip]', host);
  const panels = all('[data-panel]', host);
  const play = (panel: HTMLElement): void => all('[data-arrives]', panel).forEach(dropDot);
  for (const button of buttons) {
    button.addEventListener('click', () => {
      press(buttons, button);
      for (const panel of panels) panel.classList.toggle('is-on', panel.dataset.panel === button.dataset.slip);
      play(panels.find((panel) => panel.classList.contains('is-on'))!);
    });
  }
  onceSeen(one('.slip.is-on', host)!, 0.5, () => play(panels[0]!));
}

/* ---------- the API: the request goes through, the response comes out ---------- */

function initReply(host: HTMLElement): void {
  const buttons = all<HTMLButtonElement>('[data-ask]', host);
  const parts = all('[data-for]', host);
  const dot = one('[data-reply-dot]', host)!;
  const [first, last] = [one('.reply__stop--in h3', host)!, one('.reply__stop--out h3', host)!];
  let answer: ReturnType<typeof setTimeout>;

  const show = (culture: string, within: (part: HTMLElement) => boolean): void => {
    for (const part of parts.filter(within)) part.classList.toggle('is-on', part.dataset.for === culture);
  };
  const isRequest = (part: HTMLElement): boolean => part.classList.contains('reply__request');
  const ask = (culture: string): void => {
    show(culture, isRequest);
    const [a, b] = [first.getBoundingClientRect(), last.getBoundingClientRect()];
    const beside = Math.abs(a.top - b.top) < 2;
    const there = beside ? `translateX(${b.left - a.left}px)` : `translateY(${b.top - a.top}px)`;
    dot.animate([{ transform: 'none' }, { transform: there }], { duration: REPLY_MS, easing: 'cubic-bezier(.62, .02, .2, 1)', fill: 'forwards' });
    clearTimeout(answer);
    answer = setTimeout(() => show(culture, (part) => !isRequest(part)), REPLY_MS * 0.85);
  };
  for (const button of buttons) button.addEventListener('click', () => { press(buttons, button); ask(button.dataset.ask!); });
  onceSeen(one('.reply__way', host)!, 0.35, () => ask(buttons.find((button) => button.getAttribute('aria-pressed') === 'true')!.dataset.ask!));
  // The place of the last stop changes with the page: the dot goes back to the first.
  let width = innerWidth;
  addEventListener('resize', () => {
    if (innerWidth === width) return;
    width = innerWidth;
    for (const run of dot.getAnimations()) run.cancel();
  });
}

export function initHome(): void {
  all('.opening').forEach(initWeave);
  all('[data-slips]').forEach(initSlips);
  all('[data-stairs]').forEach((host) => initStairs(host, onceSeen));
  all('[data-reply]').forEach(initReply);
}
