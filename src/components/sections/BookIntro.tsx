"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MaskLine, Reveal, staggerContainer } from "@/components/ui/Reveal";
import styles from "./BookIntro.module.css";

const ease = [0.22, 1, 0.36, 1] as const;

export default function BookIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section id="about" ref={sectionRef} className={styles.section}>
      <motion.div
        className={styles.glow}
        aria-hidden
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.5, ease }}
      />

      <div className={`container ${styles.grid}`}>
        <div className={styles.media}>
          <motion.div style={{ y: imageY }}>
            <motion.div
              initial={{ x: -100, rotate: -8, opacity: 0 }}
              whileInView={{ x: 0, rotate: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.2, ease }}
            >
              <Image
                src="/assets/book-mockup.png"
                alt="Cover of Healing the Past Through the Melchizedek Healing Methodology"
                width={1176}
                height={940}
                className={styles.bookImage}
                sizes="(max-width: 1024px) 85vw, 55vw"
              />
            </motion.div>
          </motion.div>
        </div>

        <div className={styles.copy}>
          <Reveal direction="left">
            <Eyebrow className={styles.eyebrow}>The Book</Eyebrow>
          </Reveal>

          <motion.h2
            className={styles.title}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            variants={staggerContainer(0.15, 0.1)}
          >
            <MaskLine>
              <span className="accent">Healing</span> Begins
            </MaskLine>
            <MaskLine>Within</MaskLine>
          </motion.h2>

          <Reveal as="p" delay={0.2} className={styles.body}>
            Healing the Past Through the Melchizedek Healing Methodology explores spirituality and
            personal transformation through the lens of the Melchizedek Healing Methodology.
          </Reveal>
          <Reveal as="p" delay={0.3} className={styles.body}>
            In these pages, Todd M. Dobson shares a spiritual methodology for self-awareness and
            personal transformation — a journey beyond the past, and a return to healing that
            begins within.
          </Reveal>

          <Reveal delay={0.4} className={styles.cta}>
            <Button href="#books">Buy Now</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
