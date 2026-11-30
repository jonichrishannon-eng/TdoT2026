import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isReducedMotion } from './motionPrefs';

gsap.registerPlugin(ScrollTrigger);

/**
 * Handles smooth entrance animations, logo bar micro-interactions,
 * sticky header scroll depth, and interactive program filtering.
 */
export function initPageAnimations(): void {
  const reduced = isReducedMotion();

  // 1. Playful staggered glow-wave on the 3 ICP logo bars on hover
  document.querySelectorAll<HTMLElement>('[data-icp-logo]').forEach((logo) => {
    const bars = logo.querySelectorAll<SVGElement>('[data-logo-bar]');
    if (bars.length === 0) return;

    logo.addEventListener('mouseenter', () => {
      if (isReducedMotion()) return;
      gsap.fromTo(
        bars,
        { y: 0 },
        {
          y: -3.5,
          duration: 0.22,
          stagger: 0.06,
          yoyo: true,
          repeat: 1,
          ease: 'power2.out',
        }
      );
    });
  });

  // 2. Sticky Header subtle depth shift on scroll
  const headerShell = document.querySelector<HTMLElement>('[data-header-shell]');
  if (headerShell) {
    ScrollTrigger.create({
      start: 'top -40',
      onEnter: () => {
        headerShell.classList.add('shadow-[0_24px_60px_-14px_rgba(0,10,28,0.88)]');
      },
      onLeaveBack: () => {
        headerShell.classList.remove('shadow-[0_24px_60px_-14px_rgba(0,10,28,0.88)]');
      },
    });
  }

  // 3. Above-the-fold Hero kinetic entrance
  const heroItems = document.querySelectorAll<HTMLElement>('[data-hero-reveal]');
  const runHeroEntrance = () => {
    if (heroItems.length === 0 || isReducedMotion()) return;
    gsap.fromTo(
      heroItems,
      { opacity: 0, y: 26 },
      {
        opacity: 1,
        y: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }
    );
  };

  if (!reduced) {
    runHeroEntrance();
  }

  window.addEventListener('icp:gate-dismissed', (e: Event) => {
    const detail = (e as CustomEvent<{ reduced?: boolean }>).detail;
    if (!detail?.reduced) {
      runHeroEntrance();
    }
  });

  // 4. Desktop nav links crisp reveal
  const navLinks = document.querySelectorAll<HTMLElement>('[data-gsap-nav] a');
  if (navLinks.length > 0 && !reduced) {
    gsap.from(navLinks, {
      opacity: 0,
      y: -10,
      duration: 0.55,
      stagger: 0.07,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
    });
  }

  // 5. Scroll-triggered section reveals
  if (!reduced) {
    document.querySelectorAll<HTMLElement>('[data-scroll-reveal]').forEach((section) => {
      gsap.from(section, {
        opacity: 0,
        y: 34,
        duration: 0.78,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 86%',
          once: true,
        },
      });
    });

    document.querySelectorAll<HTMLElement>('[data-stagger-group]').forEach((group) => {
      const items = group.querySelectorAll<HTMLElement>('[data-stagger-item]');
      if (items.length === 0) return;
      gsap.from(items, {
        opacity: 0,
        y: 28,
        duration: 0.68,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: group,
          start: 'top 84%',
          once: true,
        },
      });
    });
  }

  // 6. Interactive Tagesprogramm category filter with smooth GSAP transitions
  const filterButtons = document.querySelectorAll<HTMLButtonElement>('[data-program-filter]');
  const programCards = document.querySelectorAll<HTMLElement>('[data-program-card]');

  if (filterButtons.length > 0 && programCards.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.dataset.programFilter ?? 'all';

        filterButtons.forEach((b) => {
          const isSelected = b === btn;
          b.setAttribute('aria-pressed', String(isSelected));
          b.classList.toggle('bg-icp-amber', isSelected);
          b.classList.toggle('text-icp-abyss', isSelected);
          b.classList.toggle('font-bold', isSelected);
          b.classList.toggle('bg-white/6', !isSelected);
          b.classList.toggle('text-ink-secondary', !isSelected);
        });

        const matching: HTMLElement[] = [];
        programCards.forEach((card) => {
          const cardCat = card.dataset.programCategory;
          const show = category === 'all' || cardCat === category;
          card.hidden = !show;
          if (show) matching.push(card);
        });

        if (!isReducedMotion() && matching.length > 0) {
          gsap.fromTo(
            matching,
            { opacity: 0, y: 16, scale: 0.98 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.36,
              stagger: 0.045,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            }
          );
        }
      });
    });
  }
}
