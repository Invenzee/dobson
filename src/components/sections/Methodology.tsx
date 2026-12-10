"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MaskLine, Reveal, staggerContainer } from "@/components/ui/Reveal";
import styles from "./Methodology.module.css";

const tiltSpring = { stiffness: 140, damping: 18, mass: 0.35 };

export default function Methodology() {
  const sectionRef = useRef<HTMLElement>(null);
  const rotateX = useSpring(0, tiltSpring);
  const rotateY = useSpring(0, tiltSpring);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgX = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(max-width: 1024px), (prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const bounds = sectionRef.current?.getBoundingClientRect();
    if (!bounds) return;
    const px = (event.clientX - bounds.left) / bounds.width - 0.5;
    const py = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateY.set(px * 12);
    rotateX.set(py * -12);
  }

  function handlePointerLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <section
      id="books"
      ref={sectionRef}
      className={styles.section}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <motion.div className={styles.bg} style={{ x: bgX }} aria-hidden>
        <Image
          src="/assets/sacred-geometry-violet.png"
          alt=""
          fill
          sizes="168vw"
          className={styles.bgImage}
        />
      </motion.div>
      <div className={styles.fadeTop} aria-hidden />
      <div className={styles.fadeBottom} aria-hidden />

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <Reveal direction="left">
            <Eyebrow className={styles.eyebrow}>The book</Eyebrow>
          </Reveal>

          <motion.h2
            className={styles.heading}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={staggerContainer(0.12)}
          >
            <MaskLine>
              The <span className="accent">Melchizedek</span>
            </MaskLine>
            <MaskLine>Healing Methodology</MaskLine>
          </motion.h2>

          <Reveal as="p" direction="up" delay={0.15} className={styles.body}>
            Healing the Past Through the Melchizedek Healing Methodology is Todd M. Dobson&apos;s
            invitation to a spiritual path of self-awareness and personal transformation — a way of
            meeting what still lives in the past, and choosing to heal from within.
          </Reveal>

          <Reveal direction="up" delay={0.3} className={styles.ctaRow}>
            <Button href="#contact">Buy Now</Button>
            <a href="#" className={styles.kindleLink} aria-label="Available on Amazon Kindle">
              <Image
                src="/assets/amazon-kindle.png"
                alt="Amazon Kindle"
                width={1024}
                height={223}
                className={styles.kindle}
              />
            </a>
          </Reveal>
        </div>

        <div className={styles.mockupCol}>
          <div className={styles.tiltWrap}>
            <motion.div className={styles.tilt} style={{ rotateX, rotateY }}>
              <motion.div
                initial={{ x: 140, rotate: 8, opacity: 0 }}
                whileInView={{ x: 0, rotate: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.div
                  animate={{ y: [0, -16, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Image
                    src="/assets/book-mockup.png"
                    alt="Cover of Healing the Past Through the Melchizedek Healing Methodology"
                    width={1176}
                    height={940}
                    sizes="(max-width: 1024px) 90vw, 65vw"
                    className={styles.mockupImg}
                  />
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
