import type { MenuContainerProperty } from '@evenrealities/even_hub_sdk';

export interface HudTextDescriptor {
  containerID: number;
  containerName: string;
  xPosition: number;
  yPosition: number;
  width: number;
  height: number;
  paddingLength?: number;
  borderWidth?: number;
  borderRadius?: number;
  borderColor?: number;
  isEventCapture?: number;
  /** Stacking order. All containers on a page must set it; values are unique. */
  zOrderIndex: number;
  /** Default text brightness 0-4 (omit = device default 4). */
  textColor?: number;
}

export interface HudImageDescriptor {
  containerID: number;
  containerName: string;
  xPosition: number;
  yPosition: number;
  width: number;
  height: number;
  zOrderIndex: number;
}

export interface HudLayoutDescriptor {
  key: string;
  textDescriptors: HudTextDescriptor[];
  imageDescriptors?: HudImageDescriptor[];
  /** Contextual menu. Re-sent on every create/rebuild: omitting it on a rebuild clears it. */
  menu?: MenuContainerProperty;
}

export interface HudRenderState {
  layout: HudLayoutDescriptor;
  textContents: Record<string, string>;
  /** Per-container brightness overrides (0-4), applied on create/rebuild and on upgrades. */
  textColors?: Record<string, number>;
  imageContents?: Record<string, number[]>;
}
