import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type Setup = (context: { root: HTMLElement; desktop: boolean }) => void | (() => void);

// Pages and the components inside them both look for elements, so the first to find one keeps it.
const owners = new WeakMap<HTMLElement, HTMLElement>();

function splitWords(element: HTMLElement) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);

  for (const node of nodes) {
    const parts = node.data.split(/(\s+)/).filter(Boolean);
    node.replaceWith(
      ...parts.map((part) => {
        if (!part.trim()) return ' ';
        const word = document.createElement('span');
        word.className = 'split-word';
        word.append(document.createElement('span'));
        word.firstElementChild!.textContent = part;
        return word;
      }),
    );
  }
  return element.querySelectorAll<HTMLElement>('.split-word > span');
}

function riseIn(target: HTMLElement, words: ArrayLike<HTMLElement>) {
  gsap.from(words, {
    yPercent: 105,
    duration: 1.1,
    ease: 'expo.out',
    stagger: 0.07,
    scrollTrigger: { trigger: target, start: 'top 88%', once: true },
  });
}

function lightUp(target: HTMLElement, words: ArrayLike<HTMLElement>) {
  gsap.from(words, {
    opacity: 0.14,
    ease: 'none',
    stagger: 0.1,
    scrollTrigger: { trigger: target, start: 'top 80%', end: 'bottom 55%', scrub: 0.4 },
  });
}

function fadeUp(targets: HTMLElement[]) {
  if (!targets.length) return;
  gsap.set(targets, { opacity: 0, y: 48 });
  ScrollTrigger.batch(targets, {
    start: 'top 90%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.09,
        clearProps: 'transform,opacity',
      }),
  });
}

function countUp(target: HTMLElement) {
  const counter = { value: 0 };
  gsap.to(counter, {
    value: Number(target.dataset.count),
    duration: 2,
    ease: 'expo.out',
    scrollTrigger: { trigger: target, start: 'top 88%', once: true },
    onUpdate: () => {
      target.textContent = Math.round(counter.value).toLocaleString('en-US');
    },
  });
}

/**
 * Scroll animations.
 *
 * Put the returned ref on the root element, then mark its children:
 * data-split (words rise in), data-reveal (fades up), data-read (words light up as you scroll)
 * or data-count (counts up to a number).
 */
export function useMotion(setup?: Setup) {
  const root = ref<HTMLElement | null>(null);
  let media: gsap.MatchMedia | undefined;

  onMounted(() => {
    const element = root.value;
    if (!element) return;
    gsap.registerPlugin(ScrollTrigger);

    const find = (selector: string) =>
      gsap.utils.toArray<HTMLElement>(selector, element).filter((target) => {
        if (!owners.has(target)) owners.set(target, element);
        return owners.get(target) === element;
      });
    const headings = find('[data-split]').map((target) => ({ target, words: splitWords(target) }));
    const passages = find('[data-read]').map((target) => ({ target, words: splitWords(target) }));

    media = gsap.matchMedia(element);
    media.add(
      { motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 1024px)' },
      (context) => {
        const { motion, desktop } = context.conditions!;
        if (!motion) return;
        headings.forEach(({ target, words }) => riseIn(target, words));
        passages.forEach(({ target, words }) => lightUp(target, words));
        fadeUp(find('[data-reveal]'));
        find('[data-count]').forEach(countUp);
        return setup?.({ root: element, desktop });
      },
    );

    // Late fonts change text heights and move the triggers.
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  });

  onBeforeUnmount(() => media?.revert());

  return root;
}
