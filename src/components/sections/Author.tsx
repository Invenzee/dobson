"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MaskLine, Reveal, staggerContainer } from "@/components/ui/Reveal";
import styles from "./Author.module.css";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Author() {
  return (
    <section id="about-author" className={styles.section}>
      <div className={styles.glow} aria-hidden />
      <div className={styles.ellipse} aria-hidden>
        <Image src="/assets/ellipse.svg" alt="" width={137} height={137} unoptimized />
      </div>

      <div className={`container ${styles.columns}`}>
        <div className={styles.copy}>
          <Reveal direction="left" className={styles.eyebrowWrap}>
            <Eyebrow>About the author</Eyebrow>
          </Reveal>

          <motion.h2
            className={styles.heading}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={staggerContainer(0.12)}
          >
            <MaskLine>Meet Todd</MaskLine>
            <MaskLine>M.Dobson</MaskLine>
          </motion.h2>

          <Reveal as="p" direction="up" delay={0.2} className={styles.body}>
            Todd M. Dobson is the author of Healing the Past Through the Melchizedek Healing
            Methodology and the voice behind The Melchizedek Healing Journal. His work invites
            readers into spiritual awareness, honest reflection, and lasting inner transformation.
          </Reveal>

          <Reveal direction="up" delay={0.35} className={styles.cta}>
            <Button href="#books" size="md">
              Discover My Story
            </Button>
          </Reveal>
        </div>

        <div className={styles.visual}>
          <div className={styles.pattern} aria-hidden>
            <Image src="/assets/author-pattern.png" alt="" fill sizes="(max-width: 1024px) 80vw, 821px" />
          </div>

          <motion.div
            className={styles.outline}
            aria-hidden
            initial={{ opacity: 0, x: 0, y: 0 }}
            whileInView={{ opacity: 1, x: 24, y: 24 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 1.2, ease }}
          />

          <motion.div
            className={styles.frame}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease }}
          >
            <img
              className={styles.photo}
              src="/assets/author-photo.png"
              alt="Todd M. Dobson"
              width={659}
              height={659}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
