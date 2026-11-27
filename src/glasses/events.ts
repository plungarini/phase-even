// events.ts - Glasses input routing.
//   menuItemClickEvent  -> jump to a page (Today / Week ahead / Critical days)
//   click (tap)         -> toggle Today <-> Week ahead (Critical days -> Today)
//   double click        -> system exit dialog (required on the root page)
//   foreground enter/exit -> refresh (the contextual menu overlay raises these on every open/close)

import { OsEventTypeList, type EvenAppBridge } from '@evenrealities/even_hub_sdk';

import { MENU } from './layout';
import { store, type HudPage } from './store';

const MENU_TO_PAGE: Record<number, HudPage> = {
  [MENU.today]: 'today',
  [MENU.week]: 'week',
  [MENU.critical]: 'critical',
};

export function initEventDispatcher(bridge: EvenAppBridge): void {
  bridge.onEvenHubEvent((event) => {
    // Menu selections carry no textEvent/sysEvent type; handle them first so they
    // are not mistaken for a tap below.
    const menuItemID = event.menuItemClickEvent?.itemID;
    if (menuItemID !== undefined) {
      if (menuItemID === MENU.close) {
        bridge.shutDownPageContainer(1).catch((err) => console.error('[GlassesEvents] shutdown failed', err));
        return;
      }
      const page = MENU_TO_PAGE[menuItemID];
      if (page) store.setPage(page);
      return;
    }

    const type = event.textEvent?.eventType ?? event.sysEvent?.eventType;

    if (type === OsEventTypeList.DOUBLE_CLICK_EVENT) {
      bridge.shutDownPageContainer(1).catch((err) => console.error('[GlassesEvents] shutdown failed', err));
      return;
    }

    if (type === OsEventTypeList.FOREGROUND_ENTER_EVENT || type === OsEventTypeList.FOREGROUND_EXIT_EVENT) {
      // Idempotent: only refreshes the readout, never tears anything down.
      store.refresh();
      return;
    }

    // CLICK_EVENT = 0 arrives normalised to undefined.
    if (type === OsEventTypeList.CLICK_EVENT || type === undefined) {
      // Only act on events that actually came from the capture container / sys channel.
      if (!event.textEvent && !event.sysEvent) return;
      if (!store.state.birthDate) return;
      store.setPage(store.state.page === 'today' ? 'week' : 'today');
    }
  });
}
