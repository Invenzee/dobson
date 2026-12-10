"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { fadeUpItem, staggerContainer } from "@/components/ui/Reveal";
import styles from "./Testimonials.module.css";

type Testimonial = {
  avatar: string;
  name: string;
  role: string;
  quote: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    avatar: "/assets/avatar-1.png",
    name: "Miriam Hart",
    role: "Reader",
    quote:
      "This book gave me language for a healing I had felt but never named. I finally understood that the journey begins within.",
  },
  {
    avatar: "/assets/avatar-2.png",
    name: "Claire Bennett",
    role: "Founder",
    quote:
      "Todd writes with clarity and care. The Melchizedek Healing Methodology helped me meet my past without being trapped by it.",
  },
  {
    avatar: "/assets/avatar-3.png",
    name: "Daniel Hale",
    role: "Spiritual Guide",
    quote:
      "A complete companion for the inner life — awareness, reflection, transformation, and balance, held as one path.",
  },
  {
    avatar: "/assets/avatar-1.png",
    name: "Sarah Collins",
    role: "Reader",
    quote:
      "A gentle, thoughtful guide that helped me slow down and truly reflect on my own healing journey.",
  },
  {
    avatar: "/assets/avatar-2.png",
    name: "Elena Brooks",
    role: "Wellness Coach",
    quote:
      "Beautifully written and deeply insightful. I recommend it to every client starting their path inward.",
  },
];

const cardItem: Variants = {
  hidden: { opacity: 0, x: 80 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startScroll: 0,
  });
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [dragging, setDragging] = useState(false);

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setAtStart(scrollLeft <= 2);
    setAtEnd(scrollLeft + clientWidth >= scrollWidth - 2);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateEdges();
    el.addEventListener("scroll", updateEdges, { passive: true });
    const ro = new ResizeObserver(updateEdges);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", updateEdges);
      ro.disconnect();
    };
  }, [updateEdges]);

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    if (!card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap || getComputedStyle(el).gap) || 24;
    el.scrollBy({ left: dir * (card.getBoundingClientRect().width + gap), behavior: "smooth" });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startScroll: el.scrollLeft,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active) return;
    const el = trackRef.current;
    if (!el) return;
    const dx = e.clientX - drag.startX;
    if (!drag.moved && Math.abs(dx) < 5) return;
    if (!drag.moved) {
      drag.moved = true;
      setDragging(true);
      el.setPointerCapture(e.pointerId);
    }
    el.scrollLeft = drag.startScroll - dx;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active) return;
    drag.active = false;
    setDragging(false);
    const el = trackRef.current;
    if (el?.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section className={styles.section} aria-labelledby="testimonials-heading">
      <div className={styles.glow} aria-hidden />
      <div className={`container ${styles.layout}`}>
        <motion.div
          className={styles.headline}
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
        >
          <motion.p className={styles.kicker} variants={fadeUpItem}>
            Reader Reflections
          </motion.p>
          <motion.h2 id="testimonials-heading" className={styles.title} variants={fadeUpItem}>
            What They Say
          </motion.h2>
          <motion.p className={styles.lead} variants={fadeUpItem}>
            Seekers who have begun their journey with Healing the Past Through the Melchizedek
            Healing Methodology
          </motion.p>
          <motion.div className={styles.nav} variants={fadeUpItem}>
            <button
              type="button"
              className={`${styles.navBtn} ${styles.navPrev}`}
              aria-label="Previous testimonial"
              disabled={atStart}
              onClick={() => scrollByCard(-1)}
            >
              <Image src="/assets/arrow-backward.svg" alt="" width={24} height={24} unoptimized />
            </button>
            <button
              type="button"
              className={`${styles.navBtn} ${styles.navNext}`}
              aria-label="Next testimonial"
              disabled={atEnd}
              onClick={() => scrollByCard(1)}
            >
              <Image src="/assets/arrow-forward.svg" alt="" width={24} height={24} unoptimized />
            </button>
          </motion.div>
        </motion.div>

        <motion.div
          ref={trackRef}
          className={`${styles.track} ${dragging ? styles.dragging : ""}`}
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          {TESTIMONIALS.map((item) => (
            <motion.article key={`${item.name}-${item.role}`} className={styles.slide} variants={cardItem}>
              <div className={styles.card}>
                <div className={styles.quoteBlock}>
                  <Image
                    src="/assets/ratings.svg"
                    alt=""
                    width={128}
                    height={24}
                    unoptimized
                    className={styles.ratings}
                  />
                  <p className={styles.quote}>{item.quote}</p>
                </div>
                <Image
                  src="/assets/divider.svg"
                  alt=""
                  width={356}
                  height={1}
                  unoptimized
                  className={styles.divider}
                />
                <div className={styles.profile}>
                  <div className={styles.avatar}>
                    <Image src={item.avatar} alt={item.name} width={72} height={72} sizes="72px" />
                  </div>
                  <div className={styles.meta}>
                    <p className={styles.name}>{item.name}</p>
                    <p className={styles.role}>{item.role}</p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
