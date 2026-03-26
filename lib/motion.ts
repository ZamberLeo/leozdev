import type { Variants } from "framer-motion";

/**
 * Fade up — entradas suaves de baixo para cima.
 * Usado no Hero e em seções com whileInView.
 */
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

/**
 * Stagger container — orquestra a entrada em cascata dos filhos.
 */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

/**
 * Card variant — entrada mais curta para grids de cards.
 * Inclui estado de exit para AnimatePresence.
 */
export const cardVariant: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

/**
 * Props reutilizáveis para whileInView.
 * Combina com variants de stagger ou fadeInUp no componente.
 */
export const scrollReveal = {
  initial: "hidden" as const,
  whileInView: "visible" as const,
  viewport: { once: true, amount: 0.15 },
};
