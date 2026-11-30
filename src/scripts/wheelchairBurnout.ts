import { gsap } from 'gsap';
import { isReducedMotion } from './motionPrefs';

const SPARK_COLORS = ['#fcb028', '#ffd166', '#e62824', '#ff5c57', '#84ba18', '#b4f52c'];

/**
 * Orchestrates the signature Electric Wheelchair (E-Rollstuhl) Burnout
 * Hamburger Menu button and the staggered 3-color fluorescent Fullscreen Drawer.
 */
export function initWheelchairBurnoutMenu(): void {
  const triggerBtn = document.querySelector<HTMLButtonElement>('[data-wheelchair-trigger]');
  const overlay = document.querySelector<HTMLElement>('[data-fullscreen-menu]');
  if (!triggerBtn || !overlay) return;

  const fxLayer = triggerBtn.querySelector<HTMLElement>('[data-burnout-fx]');
  const vehicle = triggerBtn.querySelector<SVGGElement>('[data-wc-vehicle]');
  const chassis = triggerBtn.querySelector<SVGGElement>('[data-wc-chassis]');
  const driveWheel = triggerBtn.querySelector<SVGGElement>('[data-wc-drive-wheel]');
  const frontWheel = triggerBtn.querySelector<SVGGElement>('[data-wc-front-wheel]');
  const spinBlur = triggerBtn.querySelector<SVGCircleElement>('[data-wc-spin-blur]');
  const headlight = triggerBtn.querySelector<SVGPolygonElement>('[data-wc-headlight]');
  const joystick = triggerBtn.querySelector<SVGGElement>('[data-wc-joystick]');
  const skids = triggerBtn.querySelector<SVGGElement>('[data-wc-skids]');
  const menuBars = triggerBtn.querySelector<SVGGElement>('[data-wc-menu-bars]');
  const barTop = triggerBtn.querySelector<SVGLineElement>('[data-menu-bar="top"]');
  const barMid = triggerBtn.querySelector<SVGLineElement>('[data-menu-bar="mid"]');
  const barBot = triggerBtn.querySelector<SVGLineElement>('[data-menu-bar="bot"]');
  const closeIcon = triggerBtn.querySelector<SVGGElement>('[data-wc-close-icon]');
  const labelEl = triggerBtn.querySelector<HTMLElement>('[data-wc-label]');
  const subLabelEl = triggerBtn.querySelector<HTMLElement>('[data-wc-sublabel]');

  const ribbonAmber = overlay.querySelector<HTMLElement>('[data-curtain-ribbon="amber"]');
  const ribbonRed = overlay.querySelector<HTMLElement>('[data-curtain-ribbon="red"]');
  const ribbonLime = overlay.querySelector<HTMLElement>('[data-curtain-ribbon="lime"]');
  const surface = overlay.querySelector<HTMLElement>('[data-curtain-surface]');
  const menuReveals = overlay.querySelectorAll<HTMLElement>('[data-menu-reveal]');
  const navLinks = overlay.querySelectorAll<HTMLAnchorElement>('[data-menu-nav-link]');

  let isOpen = false;
  let isAnimating = false;
  let hoverIdleTween: gsap.core.Tween | null = null;

  // Set exact SVG transform origins so wheelies pivot cleanly on the rear drive axle!
  if (driveWheel) gsap.set(driveWheel, { svgOrigin: '39 36.5' });
  if (frontWheel) gsap.set(frontWheel, { svgOrigin: '67.5 41.8' });
  if (chassis) gsap.set(chassis, { svgOrigin: '39 36.5' });
  if (joystick) gsap.set(joystick, { svgOrigin: '59.5 21.8' });
  if (closeIcon) gsap.set(closeIcon, { svgOrigin: '46 26', scale: 0.5, opacity: 0 });
  if (skids) gsap.set(skids, { svgOrigin: '36 47', scaleX: 0, opacity: 0 });

  /**
   * Spawns billowing tire smoke puffs and hot tri-color fluorescent sparks
   * shooting backward from the rear power-drive tire contact patch!
   */
  const emitBurnoutParticles = () => {
    if (!fxLayer || isReducedMotion()) return;

    // Dynamically measure exact rear tire contact patch so smoke & sparks erupt pixel-accurately on all screens
    const fxRect = fxLayer.getBoundingClientRect();
    const wheelRect = driveWheel?.getBoundingClientRect();
    const originX = wheelRect ? wheelRect.left - fxRect.left + wheelRect.width * 0.25 : 124;
    const originY = wheelRect ? wheelRect.bottom - fxRect.top - 3 : 88;

    // 1. Billowing Tire Smoke Clouds (12 layered puffs)
    for (let i = 0; i < 12; i++) {
      const puff = document.createElement('span');
      puff.className = 'burnout-smoke-puff';
      const size = gsap.utils.random(12, 26);
      puff.style.width = `${size}px`;
      puff.style.height = `${size}px`;
      puff.style.left = `${originX - size * 0.5}px`;
      puff.style.top = `${originY - size * 0.5}px`;
      fxLayer.appendChild(puff);

      const delay = i * 0.028;
      gsap.fromTo(
        puff,
        {
          x: gsap.utils.random(-4, 4),
          y: gsap.utils.random(-3, 2),
          scale: 0.35,
          opacity: 0.92,
        },
        {
          x: gsap.utils.random(-104, -36),
          y: gsap.utils.random(-40, -6),
          scale: gsap.utils.random(1.8, 3.0),
          opacity: 0,
          duration: gsap.utils.random(0.56, 0.94),
          delay,
          ease: 'power2.out',
          onComplete: () => puff.remove(),
        }
      );
    }

    // 2. Fluorescent Logo-Color Sparks (Amber, Red, Lime — 18 hot streaks!)
    for (let i = 0; i < 18; i++) {
      const spark = document.createElement('span');
      spark.className = 'burnout-spark';
      const color = SPARK_COLORS[i % SPARK_COLORS.length];
      const w = gsap.utils.random(6, 15);
      const h = gsap.utils.random(2, 3.4);
      spark.style.width = `${w}px`;
      spark.style.height = `${h}px`;
      spark.style.backgroundColor = color;
      spark.style.boxShadow = `0 0 8px ${color}, 0 0 15px ${color}`;
      spark.style.left = `${originX}px`;
      spark.style.top = `${originY - 1}px`;
      fxLayer.appendChild(spark);

      const angle = gsap.utils.random(-38, 10);
      const delay = gsap.utils.random(0, 0.22);

      gsap.fromTo(
        spark,
        {
          x: 0,
          y: 0,
          rotation: angle,
          scaleX: 0.4,
          opacity: 1,
        },
        {
          x: gsap.utils.random(-122, -38),
          y: gsap.utils.random(-46, 12),
          rotation: angle - gsap.utils.random(10, 28),
          scaleX: gsap.utils.random(1.15, 1.85),
          opacity: 0,
          duration: gsap.utils.random(0.34, 0.64),
          delay,
          ease: 'power3.out',
          onComplete: () => spark.remove(),
        }
      );
    }
  };

  // Hover Micro-Interaction: E-Rollstuhl revs up, headlight glows, 3 menu bars ignite in logo colors!
  triggerBtn.addEventListener('mouseenter', () => {
    if (isOpen || isAnimating || isReducedMotion()) return;

    if (headlight) gsap.to(headlight, { opacity: 0.85, duration: 0.22, ease: 'power2.out' });
    if (joystick) gsap.to(joystick, { rotation: 14, duration: 0.2, ease: 'back.out(2)' });

    if (barTop) gsap.to(barTop, { stroke: '#fcb028', x: -2, duration: 0.22 });
    if (barMid) gsap.to(barMid, { stroke: '#e62824', x: -4, duration: 0.22, delay: 0.03 });
    if (barBot) gsap.to(barBot, { stroke: '#84ba18', x: -2, duration: 0.22, delay: 0.06 });

    if (chassis) {
      hoverIdleTween?.kill();
      hoverIdleTween = gsap.to(chassis, {
        y: -0.9,
        rotation: -1.6,
        duration: 0.09,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }
  });

  triggerBtn.addEventListener('mouseleave', () => {
    if (isOpen || isAnimating) return;

    hoverIdleTween?.kill();
    hoverIdleTween = null;

    if (headlight) gsap.to(headlight, { opacity: 0, duration: 0.25 });
    if (joystick) gsap.to(joystick, { rotation: 0, duration: 0.25 });
    if (chassis) gsap.to(chassis, { y: 0, rotation: 0, duration: 0.22, ease: 'power2.out' });

    if (barTop) gsap.to(barTop, { stroke: '#f4f8fd', x: 0, duration: 0.22 });
    if (barMid) gsap.to(barMid, { stroke: '#f4f8fd', x: 0, duration: 0.22 });
    if (barBot) gsap.to(barBot, { stroke: '#f4f8fd', x: 0, duration: 0.22 });
  });

  const openMenu = () => {
    if (isOpen || isAnimating) return;
    isAnimating = true;
    isOpen = true;
    hoverIdleTween?.kill();
    hoverIdleTween = null;

    triggerBtn.setAttribute('aria-expanded', 'true');
    triggerBtn.setAttribute('aria-label', 'Navigationsmenü schließen');
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (labelEl) labelEl.textContent = 'Schließen';
    if (subLabelEl) subLabelEl.textContent = 'ESC / Klick';

    const reduced = isReducedMotion();

    if (reduced) {
      if (vehicle) gsap.set(vehicle, { opacity: 0 });
      if (menuBars) gsap.set(menuBars, { opacity: 0 });
      if (closeIcon) gsap.set(closeIcon, { opacity: 1, scale: 1 });
      gsap.set([ribbonAmber, ribbonRed, ribbonLime, surface], { xPercent: 0, x: 0 });
      gsap.set(menuReveals, { opacity: 1, y: 0 });
      isAnimating = false;
      navLinks[0]?.focus();
      return;
    }

    // Fire global burnout event so the entire page perimeter fluorescent stripes surge!
    window.dispatchEvent(new CustomEvent('icp:burnout'));

    const tl = gsap.timeline({
      onComplete: () => {
        isAnimating = false;
        navLinks[0]?.focus();
      },
    });

    // PHASE 1 (0.00s): Torque Squat + Headlight Flare + Wheelie Pop!
    if (headlight) tl.to(headlight, { opacity: 1, duration: 0.08 }, 0);
    if (joystick) tl.to(joystick, { rotation: 22, duration: 0.1, ease: 'power2.out' }, 0);

    if (barTop && barMid && barBot) {
      tl.to(barTop, { stroke: '#fcb028', x: -6, duration: 0.14 }, 0);
      tl.to(barMid, { stroke: '#e62824', x: -8, duration: 0.14 }, 0.02);
      tl.to(barBot, { stroke: '#84ba18', x: -6, duration: 0.14 }, 0.04);
    }

    if (chassis) {
      tl.to(chassis, { y: 1.8, rotation: -3, duration: 0.06, ease: 'power2.in' }, 0)
        .to(chassis, { y: -1.5, rotation: -17, duration: 0.16, ease: 'back.out(2.2)' }, 0.06)
        // High-torque electric rumble vibration during tire spin
        .to(
          chassis,
          {
            x: '+=1.4',
            rotation: -14.5,
            duration: 0.038,
            repeat: 7,
            yoyo: true,
            ease: 'none',
          },
          0.14
        );
    }

    // PHASE 2 (0.04s): Blistering High-RPM Rear Drive Wheel Spin + Tire Smoke + Sparks + Skid Marks!
    if (driveWheel) {
      tl.to(
        driveWheel,
        {
          rotation: '+=1440',
          duration: 0.48,
          ease: 'power2.in',
        },
        0.04
      );
    }

    if (spinBlur) {
      tl.to(spinBlur, { opacity: 0.95, duration: 0.1 }, 0.06).to(
        spinBlur,
        { opacity: 0, duration: 0.16 },
        0.44
      );
    }

    if (skids) {
      tl.fromTo(
        skids,
        { scaleX: 0, opacity: 1 },
        { scaleX: 1, opacity: 1, duration: 0.28, ease: 'power3.out' },
        0.08
      ).to(skids, { opacity: 0, duration: 0.25 }, 0.46);
    }

    // Trigger tire smoke & fluorescent spark particle emitter twice for rich billowing burst
    tl.add(() => emitBurnoutParticles(), 0.06);
    tl.add(() => emitBurnoutParticles(), 0.22);

    // PHASE 3 (0.36s): E-Rollstuhl launches forward out of bay & morphs cleanly into glowing Close (X)
    if (vehicle) {
      tl.to(
        vehicle,
        {
          x: 42,
          opacity: 0,
          duration: 0.24,
          ease: 'power3.in',
        },
        0.38
      );
    }
    if (menuBars) {
      tl.to(menuBars, { x: -16, opacity: 0, duration: 0.18, ease: 'power2.in' }, 0.36);
    }
    if (closeIcon) {
      tl.to(
        closeIcon,
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.3,
          ease: 'back.out(2)',
        },
        0.5
      );
    }

    // PHASE 4 (0.32s): 3 Staggered Fluorescent Curtain Ribbons sweep across into Fullscreen ICP Menu!
    const curtains = [ribbonAmber, ribbonRed, ribbonLime, surface].filter(Boolean) as HTMLElement[];
    tl.fromTo(
      curtains,
      { xPercent: 102, x: 0 },
      {
        xPercent: 0,
        duration: 0.56,
        stagger: 0.065,
        ease: 'power4.inOut',
      },
      0.34
    );

    tl.fromTo(
      menuReveals,
      { opacity: 0, y: 28 },
      {
        opacity: 1,
        y: 0,
        duration: 0.48,
        stagger: 0.06,
        ease: 'power3.out',
      },
      0.66
    );
  };

  const closeMenu = () => {
    if (!isOpen || isAnimating) return;
    isAnimating = true;
    isOpen = false;

    triggerBtn.setAttribute('aria-expanded', 'false');
    triggerBtn.setAttribute('aria-label', 'Navigationsmenü öffnen – E-Rollstuhl Burnout starten');
    if (labelEl) labelEl.textContent = 'Menü';
    if (subLabelEl) subLabelEl.textContent = 'Burnout!';

    const reduced = isReducedMotion();

    const finalizeClose = () => {
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      isAnimating = false;
      triggerBtn.focus();
    };

    if (reduced) {
      gsap.set([ribbonAmber, ribbonRed, ribbonLime, surface], { xPercent: 102 });
      if (closeIcon) gsap.set(closeIcon, { opacity: 0, scale: 0.5 });
      if (vehicle) gsap.set(vehicle, { x: 0, opacity: 1 });
      if (chassis) gsap.set(chassis, { x: 0, y: 0, rotation: 0 });
      if (menuBars) gsap.set(menuBars, { x: 0, opacity: 1 });
      finalizeClose();
      return;
    }

    const tl = gsap.timeline({ onComplete: finalizeClose });

    tl.to(menuReveals, {
      opacity: 0,
      y: -16,
      duration: 0.22,
      stagger: 0.025,
      ease: 'power2.in',
    });

    const curtainsReverse = [surface, ribbonLime, ribbonRed, ribbonAmber].filter(
      Boolean
    ) as HTMLElement[];
    tl.to(
      curtainsReverse,
      {
        xPercent: 102,
        duration: 0.48,
        stagger: 0.055,
        ease: 'power4.inOut',
      },
      0.12
    );

    // Morph Close (X) back out and roll the E-Rollstuhl smoothly into its bay!
    if (closeIcon) {
      tl.to(closeIcon, { opacity: 0, scale: 0.5, duration: 0.18, ease: 'power2.in' }, 0.15);
    }

    if (chassis) gsap.set(chassis, { x: 0, y: 0, rotation: 0 });
    if (joystick) gsap.set(joystick, { rotation: 0 });
    if (headlight) gsap.set(headlight, { opacity: 0 });

    if (vehicle) {
      tl.fromTo(
        vehicle,
        { x: -34, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.42, ease: 'back.out(1.4)' },
        0.28
      );
    }
    if (driveWheel) {
      tl.to(driveWheel, { rotation: '+=240', duration: 0.42, ease: 'power2.out' }, 0.28);
    }
    if (menuBars) {
      if (barTop) gsap.set(barTop, { stroke: '#f4f8fd', x: 0 });
      if (barMid) gsap.set(barMid, { stroke: '#f4f8fd', x: 0 });
      if (barBot) gsap.set(barBot, { stroke: '#f4f8fd', x: 0 });
      tl.fromTo(
        menuBars,
        { x: -10, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.3, ease: 'power2.out' },
        0.38
      );
    }
  };

  triggerBtn.addEventListener('click', () => {
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Allow any interactive demo trigger button on the page to fire the burnout menu!
  document.querySelectorAll<HTMLElement>('[data-trigger-burnout]').forEach((el) => {
    el.addEventListener('click', () => {
      if (!isOpen) openMenu();
    });
  });

  // Close on Escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) {
      closeMenu();
    }
  });
}
