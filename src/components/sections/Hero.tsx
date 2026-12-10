"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MaskLine, staggerContainer } from "@/components/ui/Reveal";
import styles from "./Hero.module.css";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [reduceParallax, setReduceParallax] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1024px)");
    const update = () => setReduceParallax(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bookY = useTransform(scrollYProgress, [0, 1], reduceParallax ? [0, 40] : [0, 120]);
  const textY = useTransform(scrollYProgress, [0, 1], reduceParallax ? [0, -20] : [0, -60]);
  const textOpacity = useTransform(scrollYProgress, [0, 1], reduceParallax ? [1, 0.7] : [1, 0.3]);

  return (
    <section id="home" ref={sectionRef} className={styles.hero}>
      <div className={styles.nebula}>
        <Image
          src="/assets/nebula-glow.png"
          alt=""
          fill
          sizes="100vw"
          className={styles.nebulaImg}
          priority
        />
      </div>
      <div className={styles.veil} aria-hidden />

      <div className={`container ${styles.inner}`}>
        <motion.div className={styles.content} style={{ y: textY, opacity: textOpacity }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
          >
            <Eyebrow className={styles.eyebrow}>A book by Todd M. Dobson</Eyebrow>
          </motion.div>

          <motion.h1
            className={styles.title}
            initial="hidden"
            animate="show"
            variants={staggerContainer(0.15, 0.45)}
          >
            <MaskLine>
              A Journey <span className="accent">Beyond</span>
            </MaskLine>
            <MaskLine>The Past.</MaskLine>
          </motion.h1>

          <motion.p
            className={styles.lead}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease }}
          >
            Discover The Melchizedek Healing Methodology And Explore A Spiritual Perspective On
            Healing, Self Awareness, And Personal Transformation.
          </motion.p>

          <motion.div
            className={styles.cta}
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.05, ease }}
          >
            <Button href="#books">Buy Now</Button>
          </motion.div>
        </motion.div>
      </div>

      <motion.div className={styles.book} style={{ y: bookY }}>
        <motion.div
          initial={{ x: 120, opacity: 0, rotate: 6 }}
          animate={{ x: 0, opacity: 1, rotate: 0 }}
          transition={{ duration: 1.4, delay: 0.4, ease }}
        >
          <motion.div
            animate={{ y: [0, -18, 0] }}
            transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
          >
            <Image
              src="/assets/book-mockup.png"
              alt=""
              width={1176}
              height={940}
              className={styles.bookImage}
              sizes="(max-width: 1024px) 90vw, 61vw"
              priority
            />
          </motion.div>
        </motion.div>
      </motion.div>

      <div className={styles.scrollHint} aria-hidden>
        <span className={styles.scrollLabel}>Scroll</span>
        <span className={styles.scrollLine}>
          <span className={styles.scrollDot} />
        </span>
      </div>
    </section>
  );
}
