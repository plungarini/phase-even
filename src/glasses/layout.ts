// layout.ts - HUD container layouts for Phase.
// Matches the shared shell proportions from the-void / smokeless:
// 40px header, 37px body start, 8px border radius.
//
// Pages:
//   EMPTY_LAYOUT - no birth date yet (prompt). No menu: nothing to navigate.
//   TEXT_LAYOUT  - text-only pages (Week ahead, Critical days). Shared by both so
//                  switching between them is an in-place text upgrade, not a rebuild.
//   CHART_LAYOUT - Today page: three cycle rows plus sine-chart images.
//
// Every layout sets zOrderIndex on every container (all-or-nothing, unique per page).

import { MenuContainerProperty, MenuItemProperty } from '@evenrealities/even_hub_sdk';

import type { HudLayoutDescriptor } from './types';

export const HUD_WIDTH = 576;
export const HUD_HEIGHT = 288;
export const HUD_BORDER_RADIUS = 8;

export const CONTAINER = {
  shield: 'shield',
  header: 'header',
  body: 'body',
  frame: 'frame',
  physicalRow: 'phys-row',
  emotionalRow: 'emo-row',
  intellectualRow: 'intel-row',
  physicalChart: 'phys-chart',
  emotionalChart: 'emo-chart',
  intellectualChart: 'intel-chart',
} as const;

/** Contextual menu item IDs (non-zero, unique). */
export const MENU = {
  today: 1,
  week: 2,
  critical: 3,
  close: 4,
} as const;

// Verbs/short labels only: menu items are fire-and-forget and cannot show state.
const PHASE_MENU = new MenuContainerProperty({
  menuItems: [
    new MenuItemProperty({ itemName: 'Today', itemID: MENU.today }),
    new MenuItemProperty({ itemName: 'Week ahead', itemID: MENU.week }),
    new MenuItemProperty({ itemName: 'Critical days', itemID: MENU.critical }),
    // The OS does not add a close row on device, so the app provides one.
    new MenuItemProperty({ itemName: 'Close', itemID: MENU.close }),
  ],
});

const HEADER_HEIGHT = 40;
const BODY_Y = 37;
const BODY_HEIGHT = HUD_HEIGHT - BODY_Y;
const FRAME_Y = BODY_Y;
const FRAME_HEIGHT = BODY_HEIGHT;
const ROW_X = 24;
const ROW_WIDTH = 212;
const ROW_HEIGHT = 66;
const ROW_PADDING = 4;
const CHART_X = 248;
export const CHART_WIDTH = 288;
export const CHART_HEIGHT = 50;
const ROW_START_Y = 56;
const ROW_GAP = 6;
const PHYSICAL_ROW_Y = ROW_START_Y;
const EMOTIONAL_ROW_Y = PHYSICAL_ROW_Y + ROW_HEIGHT + ROW_GAP;
const INTELLECTUAL_ROW_Y = EMOTIONAL_ROW_Y + ROW_HEIGHT + ROW_GAP;
const CHART_Y_OFFSET = 8;

/** Header text is chrome: dimmed so the readings dominate. */
const HEADER_BRIGHTNESS = 2;

const shield = (zOrderIndex: number) => ({
  containerID: 0,
  containerName: CONTAINER.shield,
  xPosition: 0,
  yPosition: 0,
  width: HUD_WIDTH,
  height: HUD_HEIGHT,
  borderWidth: 0,
  paddingLength: 0,
  isEventCapture: 1,
  zOrderIndex,
});

const header = (zOrderIndex: number) => ({
  containerID: 1,
  containerName: CONTAINER.header,
  xPosition: 12,
  yPosition: 0,
  width: HUD_WIDTH - 24,
  height: HEADER_HEIGHT,
  paddingLength: 4,
  zOrderIndex,
  textColor: HEADER_BRIGHTNESS,
});

const textBody = () => ({
  containerID: 2,
  containerName: CONTAINER.body,
  xPosition: 0,
  yPosition: BODY_Y,
  width: HUD_WIDTH,
  height: BODY_HEIGHT,
  paddingLength: 15,
  borderWidth: 1,
  borderColor: 13,
  borderRadius: HUD_BORDER_RADIUS,
  isEventCapture: 0,
  zOrderIndex: 1,
});

export const EMPTY_LAYOUT: HudLayoutDescriptor = {
  key: 'phase.empty.v6',
  textDescriptors: [shield(0), textBody(), header(2)],
};

export const TEXT_LAYOUT: HudLayoutDescriptor = {
  key: 'phase.text.v1',
  textDescriptors: [shield(0), textBody(), header(2)],
  menu: PHASE_MENU,
};

export const CHART_LAYOUT: HudLayoutDescriptor = {
  key: 'phase.root.v5',
  textDescriptors: [
    shield(0),
    {
      containerID: 2,
      containerName: CONTAINER.frame,
      xPosition: 0,
      yPosition: FRAME_Y,
      width: HUD_WIDTH,
      height: FRAME_HEIGHT,
      borderWidth: 1,
      borderColor: 13,
      borderRadius: HUD_BORDER_RADIUS,
      paddingLength: 0,
      zOrderIndex: 1,
    },
    {
      containerID: 4,
      containerName: CONTAINER.physicalRow,
      xPosition: ROW_X,
      yPosition: PHYSICAL_ROW_Y,
      width: ROW_WIDTH,
      height: ROW_HEIGHT,
      paddingLength: ROW_PADDING,
      zOrderIndex: 2,
    },
    {
      containerID: 5,
      containerName: CONTAINER.emotionalRow,
      xPosition: ROW_X,
      yPosition: EMOTIONAL_ROW_Y,
      width: ROW_WIDTH,
      height: ROW_HEIGHT,
      paddingLength: ROW_PADDING,
      zOrderIndex: 3,
    },
    {
      containerID: 6,
      containerName: CONTAINER.intellectualRow,
      xPosition: ROW_X,
      yPosition: INTELLECTUAL_ROW_Y,
      width: ROW_WIDTH,
      height: ROW_HEIGHT,
      paddingLength: ROW_PADDING,
      zOrderIndex: 4,
    },
    header(5),
  ],
  imageDescriptors: [
    {
      containerID: 20,
      containerName: CONTAINER.physicalChart,
      xPosition: CHART_X,
      yPosition: PHYSICAL_ROW_Y + CHART_Y_OFFSET,
      width: CHART_WIDTH,
      height: CHART_HEIGHT,
      zOrderIndex: 6,
    },
    {
      containerID: 21,
      containerName: CONTAINER.emotionalChart,
      xPosition: CHART_X,
      yPosition: EMOTIONAL_ROW_Y + CHART_Y_OFFSET,
      width: CHART_WIDTH,
      height: CHART_HEIGHT,
      zOrderIndex: 7,
    },
    {
      containerID: 22,
      containerName: CONTAINER.intellectualChart,
      xPosition: CHART_X,
      yPosition: INTELLECTUAL_ROW_Y + CHART_Y_OFFSET,
      width: CHART_WIDTH,
      height: CHART_HEIGHT,
      zOrderIndex: 8,
    },
  ],
  menu: PHASE_MENU,
};

export const HEADER_INNER_PX = HUD_WIDTH - 24 - 8;          // padding*2
export const BODY_INNER_PX = HUD_WIDTH - 2 * (15 + 1);      // padding*2 + border*2
export const ROW_INNER_PX = ROW_WIDTH - ROW_PADDING * 2;
