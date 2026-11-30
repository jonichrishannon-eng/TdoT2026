import { gsap } from 'gsap';
import { setMotionPreference } from './motionPrefs';

export const MODE_CHOICE_STORAGE_KEY = 'icp-tdot-mode-chosen';

/**
 * Controls the calm, slow-and-steady ease-in loading screen that asks visitors
 * to choose between "Epilepsie & Barrierefrei Modus" (animations OFF by default)
 * and "AuDHS KICKER 3000" (animations ON by default).
 *
 * Epilepsy safety: while the gate is visible (`data-gate="pending"`), all
 * background animations remain paused until the visitor makes an explicit choice.
 */
export function initModeGate(): void {
  const gate = document.querySelector<HTMLElement>('[data-mode-gate]');
  if (!gate) return;

  const html = document.documentElement;
  const easeItems = gate.querySelectorAll<HTMLElement>('[data-gate-ease]');
  const progressBar = gate.querySelector<HTMLElement>('[data-gate-progress]');
  const epilepsieBtn = gate.querySelector<HTMLButtonElement>('[data-select-mode="epilepsie"]');
  const kickerBtn = gate.querySelector<HTMLButtonElement>('[data-select-mode="kicker"]');
  const reopenButtons = document.querySelectorAll<HTMLElement>('[data-reopen-mode-gate]');

  const playSlowSteadyEaseIn = () => {
    document.body.style.overflow = 'hidden';
    gate.style.display = 'flex';
    gate.setAttribute('aria-hidden', 'false');

    // Reset start state cleanly
    gsap.set(gate, { opacity: 1 });
    gsap.set(easeItems, { opacity: 0, y: 10 });
    if (progressBar) {
      gsap.set(progressBar, { scaleX: 0 });
    }

    const tl = gsap.timeline({
      onComplete: () => {
        // Focus first safe option gently for keyboard & screen-reader users
        epilepsieBtn?.focus({ preventScroll: true });
      },
    });

    // Slow yet steady ease-in hairline progress + staggered calm fade-in
    if (progressBar) {
      tl.to(
        progressBar,
        {
          scaleX: 1,
          duration: 2.1,
          ease: 'power1.in',
        },
        0.15
      );
    }

    tl.to(
      easeItems,
      {
        opacity: 1,
        y: 0,
        duration: 1.45,
        stagger: 0.22,
        ease: 'sine.in',
      },
      0.1
    );
  };

  const dismissGate = (mode: 'epilepsie' | 'kicker') => {
    const reduced = mode === 'epilepsie';

    // Persist explicit choice & motion default
    localStorage.setItem(
      MODE_CHOICE_STORAGE_KEY,
      reduced ? 'epilepsie-barrierefrei' : 'audhs-kicker-3000'
    );
    setMotionPreference(reduced);

    // Gentle fade-out (never abrupt or flashing)
    gsap.to(gate, {
      opacity: 0,
      duration: reduced ? 0.45 : 0.75,
      ease: 'sine.inOut',
      onComplete: () => {
        html.dataset.gate = 'done';
        gate.style.display = 'none';
        gate.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        window.dispatchEvent(
          new CustomEvent('icp:gate-dismissed', {
            detail: { mode, reduced },
          })
        );
      },
    });
  };

  epilepsieBtn?.addEventListener('click', () => dismissGate('epilepsie'));
  kickerBtn?.addEventListener('click', () => dismissGate('kicker'));

  // Allow re-opening the mode selector from the menu drawer at any time
  reopenButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      // Pause background animations first so any open drawer closes calmly without motion
      setMotionPreference(true, false);
      const menuTrigger = document.querySelector<HTMLButtonElement>('[data-wheelchair-trigger]');
      if (menuTrigger?.getAttribute('aria-expanded') === 'true') {
        menuTrigger.click();
      }
      html.dataset.gate = 'pending';
      playSlowSteadyEaseIn();
    });
  });

  // Only show automatically on first visit (when no stored preference exists yet)
  const storedChoice = localStorage.getItem(MODE_CHOICE_STORAGE_KEY);
  if (!storedChoice) {
    html.dataset.gate = 'pending';
    playSlowSteadyEaseIn();
  } else {
    html.dataset.gate = 'done';
    gate.style.display = 'none';
    gate.setAttribute('aria-hidden', 'true');
  }
}
