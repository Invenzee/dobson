"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { staggerContainer } from "@/components/ui/Reveal";
import styles from "./Blogs.module.css";

const TITLE = "BLOGS";

const posts = [
  {
    card: "/assets/blog-card-1.svg",
    image: "/assets/blog-1.png",
    title: "Look Within",
    description: "Why healing begins with the courage to look inside.",
  },
  {
    card: "/assets/blog-card-2.svg",
    image: "/assets/blog-2.png",
    title: "Heal the Past",
    description: "A spiritual path for what still lives in memory.",
  },
  {
    card: "/assets/blog-card-3.svg",
    image: "/assets/blog-3.png",
    title: "Begin Here",
    description: "Four themes of the Melchizedek Healing Methodology.",
  },
] as const;

const cardItem: Variants = {
  hidden: { y: 80, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Blogs() {
  return (
    <section id="blogs" className={styles.section}>
      <div className={styles.bg} aria-hidden>
        <Image
          src="/assets/sacred-geometry-violet.png"
          alt=""
          fill
          sizes="168vw"
          className={styles.bgImage}
        />
      </div>
      <div className={styles.fadeTop} aria-hidden />
      <div className={styles.fadeBottom} aria-hidden />

      <div className={`container ${styles.inner}`}>
        <h2 className={styles.title} aria-label="Blogs">
          {TITLE.split("").map((letter, index) => (
            <span key={`${letter}-${index}`} className={styles.letterMask} aria-hidden>
              <motion.span
                className={styles.letter}
                initial={{ y: 80, rotate: 10 }}
                whileInView={{ y: 0, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                {letter}
              </motion.span>
            </span>
          ))}
        </h2>

        <motion.div
          className={styles.grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer(0.15)}
        >
          {posts.map((post) => (
            <motion.a
              key={post.card}
              href="#"
              className={styles.card}
              aria-label={`${post.title}: ${post.description}`}
              variants={cardItem}
            >
              <article className={styles.cardInner}>
                <div className={styles.cardBg}>
                  <Image
                    src={post.card}
                    alt=""
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 420px, (max-width: 1024px) 50vw, 482px"
                    style={{ width: "100%", height: "100%", objectFit: "fill" }}
                  />
                </div>
                <div className={styles.thumb}>
                  <Image
                    src={post.image}
                    alt=""
                    width={458}
                    height={353}
                    sizes="(max-width: 640px) 400px, 458px"
                    className={styles.thumbImg}
                  />
                </div>
                <div className={styles.text}>
                  <h3 className={styles.cardTitle}>{post.title}</h3>
                  <p className={styles.cardDesc}>{post.description}</p>
                </div>
                <span className={styles.ring} aria-hidden />
              </article>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
