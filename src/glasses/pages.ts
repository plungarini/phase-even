// pages.ts - Text content for the glasses "Week ahead" and "Critical days" pages.
// Text only (block-glyph sparklines), so both share one text layout and switching
// between them is an in-place upgrade.

import { cycleValue, type CycleKey, type CycleSnapshot } from '../biorhythm';
import { BODY_INNER_PX } from './layout';
import { parseISO } from './store';
import { alignRow, cellsRow, centerLine } from './text-utils';

const SHORT_DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const SHORT_MONTH = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const BLOCKS = [' ', '▁', '▂', '▃', '▄', '▅', '▆', '▇', '█'];
const FIRST_COL_PX = 132;
const COL_PX = 58;
const WEEK_DAYS = 7;
const DISCLAIMER = 'biorhythm is folklore, not science';

const LABEL: Record<CycleKey, string> = {
  physical: 'Physical',
  emotional: 'Emotional',
  intellectual: 'Intellect',
};
const SYMBOL: Record<CycleKey, string> = {
  physical: '▲',
  emotional: '●',
  intellectual: '◆',
};

function block(v: number): string {
  const idx = Math.round(((v + 1) / 2) * (BLOCKS.length - 1));
  return BLOCKS[Math.max(0, Math.min(BLOCKS.length - 1, idx))]!;
}

function signedPct(v: number): string {
  const n = Math.round(v * 100);
  return `${n >= 0 ? '+' : ''}${n}`;
}

function addDays(todayISO: string, offset: number): Date {
  const base = parseISO(todayISO) ?? new Date();
  return new Date(base.getFullYear(), base.getMonth(), base.getDate() + offset);
}

function formatDate(d: Date): string {
  return `${SHORT_DAY[d.getDay()]} ${SHORT_MONTH[d.getMonth()]} ${d.getDate()}`;
}

/** Days from today (>= 0) on which a cycle crosses zero - the "critical" days. */
export function nextCriticalOffsets(cycle: CycleSnapshot, count: number): number[] {
  const out: number[] = [];
  for (let k = -1; k < cycle.period * 2 && out.length < count; k++) {
    const a = cycleValue(cycle.day + k, cycle.period);
    const b = cycleValue(cycle.day + k + 1, cycle.period);
    const crosses = a === 0 || a < 0 !== b < 0;
    if (!crosses) continue;
    const crit = Math.abs(a) <= Math.abs(b) ? k : k + 1;
    if (crit >= 0 && !out.includes(crit)) out.push(crit);
  }
  return out;
}

function whenText(todayISO: string, offset: number): string {
  if (offset === 0) return 'today';
  if (offset === 1) return `tomorrow · ${formatDate(addDays(todayISO, 1))}`;
  return `in ${offset} days · ${formatDate(addDays(todayISO, offset))}`;
}

export function weekBody(cycles: CycleSnapshot[], todayISO: string): string {
  const header = cellsRow(
    ['', 'Now', ...Array.from({ length: WEEK_DAYS - 1 }, (_, i) => SHORT_DAY[addDays(todayISO, i + 1).getDay()]!)],
    FIRST_COL_PX,
    COL_PX,
  );
  const lines = [header];
  for (const c of cycles) {
    const values = Array.from({ length: WEEK_DAYS }, (_, i) => cycleValue(c.day + i, c.period));
    lines.push(cellsRow([`${SYMBOL[c.key]}  ${LABEL[c.key]}`, ...values.map(block)], FIRST_COL_PX, COL_PX));
    lines.push(cellsRow(['', ...values.map(signedPct)], FIRST_COL_PX, COL_PX));
  }
  lines.push(centerLine(DISCLAIMER, BODY_INNER_PX));
  return lines.join('\n');
}

export function criticalBody(cycles: CycleSnapshot[], todayISO: string): string {
  const lines = [centerLine('days a cycle crosses zero', BODY_INNER_PX)];
  for (const c of cycles) {
    const [first, second] = nextCriticalOffsets(c, 2);
    lines.push(
      alignRow(`${SYMBOL[c.key]}  ${LABEL[c.key]}`, first === undefined ? '-' : whenText(todayISO, first), BODY_INNER_PX),
    );
    lines.push(alignRow('', second === undefined ? '' : `then ${whenText(todayISO, second)}`, BODY_INNER_PX));
  }
  lines.push(centerLine(DISCLAIMER, BODY_INNER_PX));
  return lines.join('\n');
}
