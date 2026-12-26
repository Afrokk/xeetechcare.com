export interface DotFrame {
  time: number;
  delta: number;
  width: number;
  height: number;
  small: boolean;
  /** Reduced motion: painted once, so the scene must be complete. */
  still: boolean;
  tiltX: number;
  tiltY: number;
  ripple: (x: number, y: number) => void;
  plot: (x: number, y: number, size: number, alpha: number, accent: boolean) => void;
}

const COLORS = ['#f5f0ee', '#f97316'];
const LEVELS = 6;
const CURSOR = { reach: 70, push: 9 };
const RIPPLE = { life: 1.3, speed: 850, band: 110, push: 26 };

/** Runs a canvas of dots that reacts to the cursor. `paint` places the dots on every frame. */
export function useDotCanvas(paint: (frame: DotFrame) => void) {
  const canvas = ref<HTMLCanvasElement | null>(null);
  let repaint = () => {};
  let stop = () => {};

  onMounted(() => {
    const element = canvas.value;
    const context = element?.getContext('2d');
    if (!element || !context) return;

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: -9999, y: -9999, tiltX: 0, tiltY: 0 };
    const ripples: { x: number; y: number; start: number }[] = [];
    // One list per colour and brightness, so each is a single fill.
    const batches = COLORS.flatMap((color) =>
      Array.from({ length: LEVELS }, (_, level) => ({
        color,
        alpha: (level + 1) / LEVELS,
        dots: [] as number[],
      })),
    );

    const frame: DotFrame = {
      time: 0,
      delta: 0,
      width: 0,
      height: 0,
      small: false,
      still,
      tiltX: 0,
      tiltY: 0,
      ripple(x, y) {
        if (!still) ripples.push({ x, y, start: frame.time });
      },
      plot(x, y, size, alpha, accent) {
        for (const ripple of ripples) {
          const age = frame.time - ripple.start;
          const [dx, dy] = [x - ripple.x, y - ripple.y];
          const distance = Math.hypot(dx, dy) || 1;
          const near = 1 - Math.abs(distance - age * RIPPLE.speed) / RIPPLE.band;
          if (near <= 0) continue;
          const force = near * near * (1 - age / RIPPLE.life);
          x += (dx / distance) * force * RIPPLE.push;
          y += (dy / distance) * force * RIPPLE.push;
          size *= 1 + force * 0.7;
          alpha = Math.min(1, alpha + force * 0.35);
        }

        const [dx, dy] = [x - pointer.x, y - pointer.y];
        const distance = Math.hypot(dx, dy) || 1;
        if (distance < CURSOR.reach) {
          const push = (1 - distance / CURSOR.reach) ** 2 * CURSOR.push;
          x += (dx / distance) * push;
          y += (dy / distance) * push;
        }

        if (alpha < 0.04 || x < -5 || x > frame.width + 5 || y < -5 || y > frame.height + 5) return;
        const level = Math.min(LEVELS - 1, Math.floor(alpha * LEVELS));
        batches[level + (accent ? LEVELS : 0)].dots.push(x, y, size);
      },
    };

    const draw = (now: number) => {
      const time = now / 1000;
      frame.delta = Math.min(0.05, time - frame.time);
      frame.time = time;
      frame.tiltX += (pointer.tiltX - frame.tiltX) * 0.06;
      frame.tiltY += (pointer.tiltY - frame.tiltY) * 0.06;
      if (ripples.length && time - ripples[0].start > RIPPLE.life) ripples.shift();

      for (const batch of batches) batch.dots.length = 0;
      paint(frame);

      context.clearRect(0, 0, frame.width, frame.height);
      for (const { color, alpha, dots } of batches) {
        context.globalAlpha = alpha;
        context.fillStyle = color;
        context.beginPath();
        for (let i = 0; i < dots.length; i += 3) {
          context.moveTo(dots[i] + dots[i + 2], dots[i + 1]);
          context.arc(dots[i], dots[i + 1], dots[i + 2], 0, Math.PI * 2);
        }
        context.fill();
      }
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      frame.width = element.clientWidth;
      frame.height = element.clientHeight;
      frame.small = window.innerWidth < 768;
      element.width = frame.width * ratio;
      element.height = frame.height * ratio;
      context.scale(ratio, ratio);
      if (still) draw(0);
    };
    resize();
    const sizes = new ResizeObserver(resize);
    sizes.observe(element);

    if (still) {
      repaint = () => draw(0);
      stop = () => sizes.disconnect();
      return;
    }

    let request = 0;
    const loop = (now: number) => {
      draw(now);
      request = requestAnimationFrame(loop);
    };
    // Switching pages can report hidden and visible together, so only the latest entry counts.
    const visibility = new IntersectionObserver((entries) => {
      cancelAnimationFrame(request);
      if (entries.at(-1)?.isIntersecting) request = requestAnimationFrame(loop);
    });
    visibility.observe(element);

    const locate = (event: MouseEvent) => {
      const box = element.getBoundingClientRect();
      return [event.clientX - box.left, event.clientY - box.top];
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      [pointer.x, pointer.y] = locate(event);
      pointer.tiltX = pointer.x / frame.width - 0.5;
      pointer.tiltY = pointer.y / frame.height - 0.5;
    };
    const onClick = (event: MouseEvent) => {
      if ((event.target as Element).closest('a, button')) return;
      const [x, y] = locate(event);
      if (y < frame.height) frame.ripple(x, y);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('click', onClick);

    stop = () => {
      cancelAnimationFrame(request);
      visibility.disconnect();
      sizes.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('click', onClick);
    };
  });

  onBeforeUnmount(() => stop());

  return { canvas, repaint: () => repaint() };
}
