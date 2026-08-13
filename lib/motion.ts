import { type Transition, type Variants } from "framer-motion";

export const transitions = {
  default: { duration: 0.3, ease: "easeInOut" } satisfies Transition,
  fast: { duration: 0.2, ease: "easeOut" } satisfies Transition,
  spring: { type: "spring", stiffness: 300, damping: 25 } satisfies Transition,
  reveal: { duration: 0.4, ease: "easeOut" } satisfies Transition,
};

export const fadeInVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitions.reveal,
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: transitions.fast,
  },
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const reducedMotionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.1 } },
  exit: { opacity: 0, transition: { duration: 0.1 } },
};
