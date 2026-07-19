/**
 * Premium Animation Constants & Variants for Framer Motion
 * Uses a customized easeOutExpo [0.16, 1, 0.3, 1] for modern, smooth SaaS transitions.
 */

export const EASE_EXPO = [0.16, 1, 0.3, 1];

// Hover animations
export const hoverEffects = {
  cardY: {
    y: -4,
    transition: { duration: 0.25, ease: EASE_EXPO }
  },
  cardScale: {
    scale: 1.015,
    transition: { duration: 0.25, ease: EASE_EXPO }
  },
  buttonHover: {
    scale: 1.02,
    y: -1,
    transition: { duration: 0.2, ease: EASE_EXPO }
  }
};

// Scroll Reveal Variants
export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.4, ease: EASE_EXPO }
};

export const scrollReveal = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.5, ease: EASE_EXPO }
};

export const makeScrollReveal = (delay: number = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.5, delay, ease: EASE_EXPO }
});

export const listContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.05
    }
  }
};

export const listItem = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_EXPO }
  }
};
