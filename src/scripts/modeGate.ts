import { gsap } from 'gsap';
import { setMotionPreference } from './motionPrefs';

export const MODE_CHOICE_STORAGE_KEY = 'icp-tdot-mode-chosen';

const SAKURA_COLORS = ['#ffd7e6', '#f8bfd4', '#ffeaf2', '#f5aac6'];
const BOLT_SPARK_COLORS = ['#fcb028', '#ffe680', '#e62824', '#84ba18', '#ffffff'];

/**
 * Controls the calm, slow-and-steady ease-in loading screen that asks visitors
 * to choose between "Epilepsie & Barrierefrei Modus" (animations OFF by default)
 * and "AuDHS KICKER 3000" (animations ON by default).
 *
 * - Choosing "Epilepsie & Barrierefrei Modus" triggers a slow, subtle drifting Sakura petal breeze.
 * - Choosing "AuDHS KICKER 3000" triggers a crisp electric Thunderbolt strike + spark surge.
 * - Clicking the header's Motion toggle button (`[data-motion-toggle]`) or drawer button
 *   reopens the loading screen so the visitor can switch modes cleanly at any time.
 */
export function initModeGate(): void {
  const gate = document.querySelector<HTMLElement>('[data-mode-gate]');
  if (!gate) return;

  const html = document.documentElement;
  const fxLayer = document.querySelector<HTMLElement>('[data-mode-fx-layer]');
  const boltSvg = fxLayer?.querySelector<SVGSVGElement>('[data-thunderbolt-svg]') ?? null;
  const boltMainPaths = fxLayer?.querySelectorAll<SVGPathElement>('[data-bolt-main]') ?? [];
  const boltBranches = fxLayer?.querySelectorAll<SVGPathElement>('[data-bolt-branch]') ?? [];
  const boltRing = fxLayer?.querySelector<SVGCircleElement>('[data-bolt-ring]') ?? null;

  const easeItems = gate.querySelectorAll<HTMLElement>('[data-gate-ease]');
  const progressBar = gate.querySelector<HTMLElement>('[data-gate-progress]');
  const epilepsieBtn = gate.querySelector<HTMLButtonElement>('[data-select-mode="epilepsie"]');
  const kickerBtn = gate.querySelector<HTMLButtonElement>('[data-select-mode="kicker"]');

  // Both the old header animations toggle button AND the menu drawer button reopen the loading screen!
  const reopenButtons = document.querySelectorAll<HTMLElement>(
    '[data-reopen-mode-gate], [data-motion-toggle]'
  );

  let isTransitioning = false;

  /**
   * Slow, serene, non-flashing Sakura cherry blossom drift for "Epilepsie & Barrierefrei Modus".
   * Petals gently appear, float downward with a calm breeze sway, and softly dissolve away.
   */
  const playSakuraBreeze = () => {
    if (!fxLayer) return;

    const petalCount = 15;
    for (let i = 0; i < petalCount; i++) {
      const wrapper = document.createElement('div');
      wrapper.className = 'sakura-petal-particle';
      const size = gsap.utils.random(14, 24);
      const color = SAKURA_COLORS[i % SAKURA_COLORS.length];
      const startX = gsap.utils.random(6, 94);
      const startY = gsap.utils.random(-8, 22);

      wrapper.style.left = `${startX}vw`;
      wrapper.style.top = `${startY}vh`;
      wrapper.style.width = `${size}px`;
      wrapper.style.height = `${size}px`;
      wrapper.innerHTML = `<svg viewBox="0 0 28 28" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 25C8.2 21.6 4.5 16.4 4.5 10.8C4.5 6.8 7.5 4 10.9 4C12.5 4 13.4 5.1 14 6.6C14.6 5.1 15.5 4 17.1 4C20.5 4 23.5 6.8 23.5 10.8C23.5 16.4 19.8 21.6 14 25Z" fill="${color}" fill-opacity="0.82"/>
      </svg>`;

      fxLayer.appendChild(wrapper);

      const delay = gsap.utils.random(0, 0.75);
      const duration = gsap.utils.random(2.8, 4.1);
      const driftX = gsap.utils.random(-55, 85);
      const driftY = gsap.utils.random(220, 420);
      const rotStart = gsap.utils.random(-30, 30);
      const rotEnd = rotStart + gsap.utils.random(-75, 95);

      const petalTl = gsap.timeline({
        delay,
        onComplete: () => wrapper.remove(),
      });

      // Gentle slow ease-in opacity, steady peaceful fall, soft fade-out
      petalTl
        .fromTo(
          wrapper,
          { opacity: 0, x: 0, y: 0, rotation: rotStart, scale: 0.75 },
          {
            opacity: gsap.utils.random(0.55, 0.78),
            scale: 1,
            duration: 0.9,
            ease: 'sine.inOut',
          },
          0
        )
        .to(
          wrapper,
          {
            x: driftX,
            y: driftY,
            rotation: rotEnd,
            duration,
            ease: 'sine.inOut',
          },
          0
        )
        .to(
          wrapper,
          {
            opacity: 0,
            duration: 1.1,
            ease: 'sine.out',
          },
          Math.max(1.2, duration - 1.1)
        );
    }
  };

  /**
   * Crisp electric Thunderbolt strike + ICP tri-color plasma sparks for "AuDHS KICKER 3000".
   */
  const playThunderboltStrike = (onImpact?: () => void) => {
    if (!fxLayer || !boltSvg) {
      onImpact?.();
      return;
    }

    const prepareStroke = (path: SVGPathElement) => {
      const len = path.getTotalLength();
      path.style.strokeDasharray = `${len}`;
      gsap.set(path, { strokeDashoffset: len, opacity: 1 });
    };

    boltMainPaths.forEach(prepareStroke);
    boltBranches.forEach(prepareStroke);

    if (boltRing) {
      gsap.set(boltRing, { svgOrigin: '496 390', scale: 0.4, opacity: 0 });
    }

    // Spawn crisp electric plasma sparks from center strike area
    const emitBoltSparks = () => {
      for (let i = 0; i < 16; i++) {
        const spark = document.createElement('span');
        spark.className = 'burnout-spark';
        const color = BOLT_SPARK_COLORS[i % BOLT_SPARK_COLORS.length];
        const w = gsap.utils.random(10, 22);
        const h = gsap.utils.random(2, 3.5);
        spark.style.width = `${w}px`;
        spark.style.height = `${h}px`;
        spark.style.backgroundColor = color;
        spark.style.boxShadow = `0 0 10px ${color}, 0 0 18px ${color}`;
        spark.style.left = '50%';
        spark.style.top = '54%';
        fxLayer.appendChild(spark);

        const angle = gsap.utils.random(0, 360);
        const rad = (angle * Math.PI) / 180;
        const dist = gsap.utils.random(90, 240);

        gsap.fromTo(
          spark,
          { x: 0, y: 0, rotation: angle, opacity: 1, scaleX: 0.5 },
          {
            x: Math.cos(rad) * dist,
            y: Math.sin(rad) * dist,
            scaleX: 1.5,
            opacity: 0,
            duration: gsap.utils.random(0.32, 0.58),
            ease: 'power3.out',
            onComplete: () => spark.remove(),
          }
        );
      }
    };

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(boltSvg, { opacity: 0 });
      },
    });

    tl.set(boltSvg, { opacity: 1 }, 0)
      // Rapid vertical lightning strike draw-down
      .to(
        boltMainPaths,
        {
          strokeDashoffset: 0,
          duration: 0.16,
          ease: 'power4.out',
        },
        0
      )
      // Forked crimson & lime side-bolts crackle outward
      .to(
        boltBranches,
        {
          strokeDashoffset: 0,
          duration: 0.14,
          stagger: 0.03,
          ease: 'power3.out',
        },
        0.07
      )
      // Impact shockwave ring + plasma sparks + unveil callback
      .add(() => {
        emitBoltSparks();
        onImpact?.();
      }, 0.15);

    if (boltRing) {
      tl.to(
        boltRing,
        { scale: 6.5, opacity: 0.78, duration: 0.24, ease: 'power2.out' },
        0.14
      ).to(boltRing, { scale: 9.5, opacity: 0, duration: 0.26, ease: 'power2.out' }, 0.34);
    }

    // Crisp electric crackle fade-out
    tl.to(boltSvg, { opacity: 0.55, duration: 0.06 }, 0.22)
      .to(boltSvg, { opacity: 0.95, duration: 0.06 }, 0.28)
      .to(boltSvg, { opacity: 0, duration: 0.34, ease: 'power2.out' }, 0.34);
  };

  const playSlowSteadyEaseIn = () => {
    isTransitioning = false;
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

  const finalizeDismiss = (mode: 'epilepsie' | 'kicker', reduced: boolean) => {
    html.dataset.gate = 'done';
    gate.style.display = 'none';
    gate.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    isTransitioning = false;

    window.dispatchEvent(
      new CustomEvent('icp:gate-dismissed', {
        detail: { mode, reduced },
      })
    );

    if (!reduced) {
      // Kick the 3 fluorescent perimeter stripes into turbo glow on AuDHS KICKER 3000 launch!
      window.dispatchEvent(new CustomEvent('icp:burnout'));
    }
  };

  const dismissGate = (mode: 'epilepsie' | 'kicker') => {
    if (isTransitioning) return;
    isTransitioning = true;

    const reduced = mode === 'epilepsie';

    // Persist explicit choice & motion default
    localStorage.setItem(
      MODE_CHOICE_STORAGE_KEY,
      reduced ? 'epilepsie-barrierefrei' : 'audhs-kicker-3000'
    );
    setMotionPreference(reduced);

    if (reduced) {
      // Barrierefrei mode: slow, subtle drifting Sakura petals while the gate gently dissolves
      playSakuraBreeze();
      gsap.to(gate, {
        opacity: 0,
        duration: 1.05,
        delay: 0.45,
        ease: 'sine.inOut',
        onComplete: () => finalizeDismiss('epilepsie', true),
      });
    } else {
      // AuDHS KICKER 3000 mode: Thunderbolt strike, then energetic gate reveal!
      playThunderboltStrike(() => {
        gsap.to(gate, {
          opacity: 0,
          duration: 0.46,
          delay: 0.14,
          ease: 'power2.out',
          onComplete: () => finalizeDismiss('kicker', false),
        });
      });
    }
  };

  epilepsieBtn?.addEventListener('click', () => dismissGate('epilepsie'));
  kickerBtn?.addEventListener('click', () => dismissGate('kicker'));

  // Reopen the loading screen when clicking the header animations toggle OR menu drawer button
  reopenButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (html.dataset.gate === 'pending') return;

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
