// tick.ts - Drive periodic re-renders so the header clock advances
// and today's date rolls over at midnight.

import { store } from './store';

/** Re-emits the store every 30 s so the header clock stays fresh. */
export function startTick(): void {
  setInterval(() => store.refresh(), 30_000);
}
