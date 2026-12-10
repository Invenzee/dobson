"use client";

import { motion, type Variants } from "framer-motion";
import type { ElementType, ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right" | "none";

const offset: Record<Direction, { x: number; y: number }> = {
  up: { x: 0, y: 40 },
  down: { x: 0, y: -40 },
  left: { x: 60, y: 0 },
  right: { x: -60, y: 0 },
  none: { x: 0, y: 0 },
};

type RevealProps = {
  children: ReactNode;
  as?: "div" | "section" | "li" | "p" | "span" | "h1" | "h2" | "h3" | "article";
  direction?: Direction;
  delay?: number;
  duration?: number;
  scale?: number;
  amount?: number;
  className?: string;
};

/** Fades + slides its children into view once when scrolled into the viewport. */
export function Reveal({
  children,
  as = "div",
  direction = "up",
  delay = 0,
  duration = 0.9,
  scale = 1,
  amount = 0.25,
  className,
}: RevealProps) {
  const Tag = motion[as] as ElementType;
  const { x, y } = offset[direction];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, x, y, scale }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}

export const staggerContainer = (stagger = 0.12, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
});

export const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

/** Line-by-line masked rise used for big Bebas headings. Wrap each line in <MaskLine>. */
export const lineRise: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } },
};

export function MaskLine({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={className} style={{ display: "block", overflow: "hidden", paddingBottom: "0.04em" }}>
      <motion.span style={{ display: "block" }} variants={lineRise}>
        {children}
      </motion.span>
    </span>
  );
}
