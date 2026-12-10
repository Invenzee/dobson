"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./Quote.module.css";

const QUOTE = "“The journey toward transformation begins with the willingness to look within.”";
const WORDS = QUOTE.split(" ");

function Word({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const start = index / total;
  const end = (index + 1) / total;
  const opacity = useTransform(progress, [start, end], [0.15, 1]);

  return (
    <motion.span className={styles.word} style={{ opacity: reduce ? 1 : opacity }}>
      {word}
    </motion.span>
  );
}

export default function Quote() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress: wordProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "center 50%"],
  });

  const { scrollYProgress: bgProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bgScale = useTransform(bgProgress, [0, 1], [reduce ? 1 : 1.15, 1]);

  return (
    <section ref={ref} className={styles.section}>
      <motion.div className={styles.bg} style={{ scale: bgScale }} aria-hidden>
        <Image
          src="/assets/sacred-geometry-violet.png"
          alt=""
          fill
          sizes="100vw"
        />
      </motion.div>
      <div className={styles.fadeTop} aria-hidden />
      <div className={styles.fadeBottom} aria-hidden />

      <div className={styles.content}>
        <Reveal>
          <Eyebrow align="center">A reflection for the journey</Eyebrow>
        </Reveal>

        <blockquote className={styles.quote}>
          {WORDS.map((word, index) => (
            <Word
              key={`${word}-${index}`}
              word={word}
              index={index}
              total={WORDS.length}
              progress={wordProgress}
            />
          ))}
        </blockquote>

        <Reveal delay={0.15}>
          <p className={styles.attr}>— Todd M. Dobson</p>
        </Reveal>
      </div>
    </section>
  );
}
