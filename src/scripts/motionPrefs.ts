const MOTION_STORAGE_KEY = 'icp-tdot-motion';
const CONTRAST_STORAGE_KEY = 'icp-tdot-contrast';
const MODE_CHOICE_STORAGE_KEY = 'icp-tdot-mode-chosen';

export function isReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  const htmlState = document.documentElement.dataset.motion;
  if (htmlState === 'reduced') return true;
  if (htmlState === 'full') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function updateMotionUI(reduced: boolean): void {
  const html = document.documentElement;
  const motionBtn = document.querySelector<HTMLButtonElement>('[data-motion-toggle]');
  const motionLabel = document.querySelector<HTMLElement>('[data-motion-label]');
  const motionIcon = document.querySelector<SVGElement>('[data-motion-icon]');

  html.dataset.motion = reduced ? 'reduced' : 'full';

  if (motionBtn) {
    motionBtn.setAttribute('aria-pressed', String(reduced));
    motionBtn.title = reduced
      ? 'Animationen wieder aktivieren (AuDHS KICKER 3000)'
      : 'Animationen pausieren (Epilepsie & Barrierefrei Modus)';
  }
  if (motionLabel) {
    motionLabel.textContent = reduced ? 'Motion: Aus' : 'Motion: An';
  }
  if (motionIcon) {
    motionIcon.classList.toggle('text-icp-lime', !reduced);
    motionIcon.classList.toggle('text-ink-muted', reduced);
  }
}

export function setMotionPreference(reduced: boolean, persist = true): void {
  if (persist) {
    localStorage.setItem(MOTION_STORAGE_KEY, reduced ? 'reduced' : 'full');
  }
  updateMotionUI(reduced);
  window.dispatchEvent(new CustomEvent('icp:motion-change', { detail: { reduced } }));
}

export function initAccessibilityControls(): void {
  const html = document.documentElement;
  const motionBtn = document.querySelector<HTMLButtonElement>('[data-motion-toggle]');
  const contrastBtn = document.querySelector<HTMLButtonElement>('[data-contrast-toggle]');

  // While the first-visit mode gate is pending, force animations OFF for epilepsy safety
  const hasChosenMode = Boolean(localStorage.getItem(MODE_CHOICE_STORAGE_KEY));
  const savedMotion = localStorage.getItem(MOTION_STORAGE_KEY);
  const systemReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const initialReduced = !hasChosenMode
    ? true
    : savedMotion
      ? savedMotion === 'reduced'
      : systemReduced;

  updateMotionUI(initialReduced);
  window.dispatchEvent(new CustomEvent('icp:motion-change', { detail: { reduced: initialReduced } }));

  motionBtn?.addEventListener('click', () => {
    const nextReduced = !isReducedMotion();
    localStorage.setItem(
      MODE_CHOICE_STORAGE_KEY,
      nextReduced ? 'epilepsie-barrierefrei' : 'audhs-kicker-3000'
    );
    setMotionPreference(nextReduced, true);
  });

  // Restore & wire High-Contrast toggle
  const savedContrast = localStorage.getItem(CONTRAST_STORAGE_KEY);
  const applyContrastState = (high: boolean) => {
    html.dataset.contrast = high ? 'high' : 'normal';
    if (contrastBtn) {
      contrastBtn.setAttribute('aria-pressed', String(high));
      contrastBtn.textContent = high ? 'Kontrast: Hoch' : 'Kontrast: Normal';
    }
  };

  applyContrastState(savedContrast === 'high');

  contrastBtn?.addEventListener('click', () => {
    const isHigh = html.dataset.contrast === 'high';
    const nextHigh = !isHigh;
    localStorage.setItem(CONTRAST_STORAGE_KEY, nextHigh ? 'high' : 'normal');
    applyContrastState(nextHigh);
  });
}
