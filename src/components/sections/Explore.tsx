"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import type { PointerEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MaskLine, Reveal, staggerContainer } from "@/components/ui/Reveal";
import styles from "./Explore.module.css";

const CARDS = [
  {
    icon: "/assets/icon-spiritual-awareness.svg",
    width: 94,
    height: 94,
    title: "Spiritual Awareness",
    description: "Awaken to the spiritual dimension of healing and see your growth as a sacred unfolding.",
  },
  {
    icon: "/assets/icon-personal-reflection.svg",
    width: 82,
    height: 82,
    title: "Personal Reflection",
    description: "Practice attentive self-inquiry. Transformation begins with the willingness to look within.",
  },
  {
    icon: "/assets/icon-inner-transformation.svg",
    width: 64,
    height: 64,
    title: "Inner Transformation",
    description: "Heal from the inside out. Lasting change is not imposed — it begins within.",
  },
  {
    icon: "/assets/icon-connection-balance.svg",
    width: 77,
    height: 77,
    title: "Connection & Balance",
    description: "Restore relationship with yourself and others, and return to rhythm, connection, and balance.",
  },
] as const;

const cardReveal: Variants = {
  hidden: { opacity: 0, y: 60, rotateX: 12 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

function handleCardPointerMove(event: PointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export default function Explore() {
  return (
    <section className={styles.section}>
      <div className={styles.glow} aria-hidden />
      <div className={styles.ellipse} aria-hidden>
        <Image src="/assets/ellipse.svg" alt="" width={137} height={137} unoptimized />
      </div>

      <div className={`container ${styles.inner}`}>
        <Eyebrow align="center">Explore the methodology</Eyebrow>

        <motion.h2
          className={styles.heading}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={staggerContainer(0.12)}
        >
          <MaskLine>Explore A Deeper Connection</MaskLine>
          <MaskLine>
            With <span className="accent">Yourself</span>
          </MaskLine>
        </motion.h2>

        <p className={styles.subtitle}>
          Four pathways of the Melchizedek Healing Methodology — each one an invitation to look
          within and begin healing the past.
        </p>

        <motion.div
          className={styles.grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer(0.12)}
        >
          {CARDS.map((card) => (
            <motion.div key={card.title} className={styles.cardWrap} variants={cardReveal}>
              <article className={styles.card} onPointerMove={handleCardPointerMove}>
                <div className={styles.iconBox}>
                  <Image
                    className={styles.icon}
                    src={card.icon}
                    alt=""
                    width={card.width}
                    height={card.height}
                    unoptimized
                  />
                </div>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardDesc}>{card.description}</p>
              </article>
            </motion.div>
          ))}
        </motion.div>

        <Reveal direction="up" className={styles.cta}>
          <Button href="#books">Buy Now</Button>
        </Reveal>
      </div>
    </section>
  );
}
