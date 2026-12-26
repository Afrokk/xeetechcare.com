import type { Gadget, Model } from '@/types/dots';
import { everything } from './everything';
import { glasses } from './glasses';
import { phones } from './phones';
import { tv } from './tv';
import { vacuum } from './vacuum';

export { createCamera, fitDots } from './render';
export { ENGINES, rocket } from './rocket';
export { smooth } from './shapes';

export const gadgets: Record<Gadget, Model> = { phones, tv, vacuum, glasses, everything };
