import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isReducedMotion } from './motionPrefs';

gsap.registerPlugin(ScrollTrigger);

interface StripePair {
  key: 'amber' | 'red' | 'lime';
  phaseOffset: number;
  glow: SVGRectElement;
  core: SVGRectElement;
}

/**
 * Animates the 3 fluorescent ICP logo stripes (Amber, Red, Lime)
 * racing continuously around the entire viewport perimeter.
 * Reacts smoothly to scroll velocity and surges dramatically on E-Rollstuhl burnout!
 */
export function initPerimeterStripes(): void {
  const svg = document.getElementById('icp-neon-perimeter-svg') as SVGSVGElement | null;
  if (!svg) return;

  const track = svg.querySelector<SVGRectElement>('[data-perimeter-track]');
  const keys: Array<'amber' | 'red' | 'lime'> = ['amber', 'red', 'lime'];

  const stripes: StripePair[] = [];
  keys.forEach((key, index) => {
    const glow = svg.querySelector<SVGRectElement>(
      `[data-perimeter-stripe="${key}"][data-layer="glow"]`
    );
    const core = svg.querySelector<SVGRectElement>(
      `[data-perimeter-stripe="${key}"][data-layer="core"]`
    );
    if (glow && core) {
      stripes.push({
        key,
        phaseOffset: index / 3,
        glow,
        core,
      });
    }
  });

  if (stripes.length === 0) return;

  let activeTweens: gsap.core.Tween[] = [];
  let speedRestoreTween: gsap.core.Tween | null = null;
  const speedProxy = { timeScale: 1 };

  const applyTimeScale = () => {
    for (const tw of activeTweens) {
      tw.timeScale(speedProxy.timeScale);
    }
  };

  const buildGeometryAndAnimate = () => {
    // Kill existing tweens cleanly before recalculating viewport perimeter
    activeTweens.forEach((t) => t.kill());
    activeTweens = [];

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const inset = vw >= 768 ? 12 : 8;
    const radius = vw >= 768 ? 20 : 14;
    const rectW = Math.max(40, vw - inset * 2);
    const rectH = Math.max(40, vh - inset * 2);

    svg.setAttribute('viewBox', `0 0 ${vw} ${vh}`);

    const allRects: SVGRectElement[] = [];
    if (track) allRects.push(track);
    stripes.forEach((s) => {
      allRects.push(s.glow, s.core);
    });

    allRects.forEach((r) => {
      r.setAttribute('x', String(inset));
      r.setAttribute('y', String(inset));
      r.setAttribute('width', String(rectW));
      r.setAttribute('height', String(rectH));
      r.setAttribute('rx', String(radius));
      r.setAttribute('ry', String(radius));
    });

    const perimeter = stripes[0].core.getTotalLength();
    // Each fluorescent stripe occupies ~21% of the perimeter so all 3 colors
    // are always vividly visible racing around the viewport with luminous breathing room
    const stripeLen = Math.max(160, perimeter * 0.21);
    const gapLen = Math.max(120, perimeter - stripeLen);
    const dashArray = `${stripeLen} ${gapLen}`;

    const reduced = isReducedMotion();

    stripes.forEach(({ glow, core, phaseOffset }) => {
      const startOffset = -perimeter * phaseOffset;
      [glow, core].forEach((el) => {
        el.style.strokeDasharray = dashArray;
        gsap.set(el, { strokeDashoffset: startOffset });
      });

      if (!reduced) {
        // Continuous hypnotic clockwise orbit around the entire viewport
        const tween = gsap.to([glow, core], {
          strokeDashoffset: startOffset - perimeter,
          duration: 13.5,
          repeat: -1,
          ease: 'none',
        });
        activeTweens.push(tween);
      }
    });

    speedProxy.timeScale = 1;
    applyTimeScale();
  };

  buildGeometryAndAnimate();

  // Debounced resize handler so corners never warp when resizing window
  let resizeTimer: number | undefined;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(buildGeometryAndAnimate, 120);
  });

  // React to live Accessibility Motion Toggle
  window.addEventListener('icp:motion-change', () => {
    buildGeometryAndAnimate();
  });

  // Scroll-velocity reactivity: scrolling smoothly revs up the fluorescent stripes!
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      if (isReducedMotion() || activeTweens.length === 0) return;
      const velocity = Math.abs(self.getVelocity());
      const boost = gsap.utils.clamp(1, 3.6, 1 + velocity / 900);
      if (boost > speedProxy.timeScale) {
        speedRestoreTween?.kill();
        speedProxy.timeScale = boost;
        applyTimeScale();
        speedRestoreTween = gsap.to(speedProxy, {
          timeScale: 1,
          duration: 0.9,
          ease: 'power3.out',
          onUpdate: applyTimeScale,
        });
      }
    },
  });

  // Burnout Overdrive Surge! When the E-Rollstuhl menu does a burnout,
  // all 3 fluorescent perimeter stripes flash brightly and rocket around the viewport!
  window.addEventListener('icp:burnout', () => {
    if (isReducedMotion() || activeTweens.length === 0) return;

    speedRestoreTween?.kill();
    speedProxy.timeScale = 5.8;
    applyTimeScale();

    speedRestoreTween = gsap.to(speedProxy, {
      timeScale: 1,
      duration: 1.45,
      ease: 'expo.out',
      onUpdate: applyTimeScale,
    });

    const glowEls = stripes.map((s) => s.glow);
    gsap.fromTo(
      glowEls,
      { strokeWidth: 8.5, opacity: 1 },
      {
        strokeWidth: 4.5,
        opacity: 0.92,
        duration: 0.9,
        ease: 'power2.out',
      }
    );
  });
}
