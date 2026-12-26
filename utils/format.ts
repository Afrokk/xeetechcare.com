import { stats } from './site';

/** 1790000 -> "1.79M" */
export function compact(value: number) {
  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 2,
  }).format(value);
}

/** 1790000 -> "1.7M+" */
export function roundedDown(value: number) {
  const step = 10 ** (Math.floor(Math.log10(value)) - 1);
  return `${compact(Math.floor(value / step) * step)}+`;
}

/** Fills in {statName} as "1.79M" and {statName+} as "1.7M+". */
export function withStats(text: string) {
  return text.replace(/\{(\w+)(\+?)\}/g, (_, name: keyof typeof stats, plus) =>
    plus ? roundedDown(stats[name]) : compact(stats[name]),
  );
}

export function stripTags(html: string) {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
