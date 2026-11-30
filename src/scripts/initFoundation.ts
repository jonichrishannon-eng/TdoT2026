import { initAccessibilityControls } from './motionPrefs';
import { initModeGate } from './modeGate';
import { initPerimeterStripes } from './perimeterStripes';
import { initWheelchairBurnoutMenu } from './wheelchairBurnout';
import { initPageAnimations } from './pageAnimations';

let initialized = false;

/**
 * Single clean entry point initializing all interactive modules of the
 * Stiftung ICP München Tag der offenen Tür layout foundation.
 */
export function initIcpFoundation(): void {
  if (initialized) return;
  initialized = true;

  initAccessibilityControls();
  initModeGate();
  initPerimeterStripes();
  initWheelchairBurnoutMenu();
  initPageAnimations();
}
