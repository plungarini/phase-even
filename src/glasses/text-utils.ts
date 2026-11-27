// text-utils.ts — Pixel-accurate text layout helpers for the G2 HUD.
// The glasses font is proportional; we use @evenrealities/pretext to measure
// each string in the same metrics the firmware renders with.

import { getTextWidth } from '@evenrealities/pretext';

const SPACE_WIDTH = getTextWidth(' ') || 5;
const WRAP_SAFETY_PX = 4;

function spacesForPx(targetPx: number): string {
  if (targetPx <= 0) return '';
  const count = Math.floor(targetPx / SPACE_WIDTH);
  return count > 0 ? ' '.repeat(count) : '';
}

export function centerLine(text: string, innerWidthPx: number): string {
  const leftPx = Math.max(0, (innerWidthPx - WRAP_SAFETY_PX - getTextWidth(text)) / 2);
  return `${spacesForPx(leftPx)}${text}`;
}

export function alignRow(left: string, right: string, innerWidthPx: number): string {
  const available = innerWidthPx - WRAP_SAFETY_PX - getTextWidth(left) - getTextWidth(right);
  if (available <= 0) return `${left} ${right}`;
  return `${left}${spacesForPx(available)}${right}`;
}

/**
 * Lay out table cells at fixed pixel columns. The first cell is left-aligned in
 * `firstColPx`; the rest are centred in `colPx`. Tracks the real rendered width so
 * rounding to whole spaces does not drift across columns.
 */
export function cellsRow(cells: string[], firstColPx: number, colPx: number): string {
  let out = '';
  cells.forEach((cell, i) => {
    const width = getTextWidth(cell);
    const target = i === 0 ? 0 : firstColPx + (i - 1) * colPx + Math.max(0, (colPx - width) / 2);
    out += spacesForPx(target - getTextWidth(out));
    out += cell;
  });
  return out;
}
