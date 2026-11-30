const MOTION_STORAGE_KEY = 'icp-tdot-motion';
const CONTRAST_STORAGE_KEY = 'icp-tdot-contrast';

export function isReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  const htmlState = document.documentElement.dataset.motion;
  if (htmlState === 'reduced') return true;
  if (htmlState === 'full') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function initAccessibilityControls(): void {
  const html = document.documentElement;
  const motionBtn = document.querySelector<HTMLButtonElement>('[data-motion-toggle]');
  const motionLabel = document.querySelector<HTMLElement>('[data-motion-label]');
  const motionIcon = document.querySelector<SVGElement>('[data-motion-icon]');
  const contrastBtn = document.querySelector<HTMLButtonElement>('[data-contrast-toggle]');

  // Restore saved motion preference or default to system preference
  const savedMotion = localStorage.getItem(MOTION_STORAGE_KEY);
  const systemReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const initialReduced = savedMotion ? savedMotion === 'reduced' : systemReduced;

  const applyMotionState = (reduced: boolean) => {
    html.dataset.motion = reduced ? 'reduced' : 'full';
    if (motionBtn) {
      motionBtn.setAttribute('aria-pressed', String(reduced));
      motionBtn.title = reduced
        ? 'Animationen wieder aktivieren'
        : 'Animationen pausieren (Barrierefreiheit)';
    }
    if (motionLabel) {
      motionLabel.textContent = reduced ? 'Motion: Aus' : 'Motion: An';
    }
    if (motionIcon) {
      motionIcon.classList.toggle('text-icp-lime', !reduced);
      motionIcon.classList.toggle('text-ink-muted', reduced);
    }
    window.dispatchEvent(new CustomEvent('icp:motion-change', { detail: { reduced } }));
  };

  applyMotionState(initialReduced);

  motionBtn?.addEventListener('click', () => {
    const nextReduced = !isReducedMotion();
    localStorage.setItem(MOTION_STORAGE_KEY, nextReduced ? 'reduced' : 'full');
    applyMotionState(nextReduced);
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
