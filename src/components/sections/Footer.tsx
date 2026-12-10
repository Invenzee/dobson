"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { fadeUpItem, staggerContainer } from "@/components/ui/Reveal";
import styles from "./Footer.module.css";

const SHORT_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Books", href: "#books" },
  { label: "Blogs", href: "#blogs" },
  { label: "Contact", href: "#contact" },
] as const;

export default function Footer() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();
    setSubmitted(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.geometry} aria-hidden>
        <div className={styles.geometryInner}>
          <Image
            src="/assets/sacred-geometry-violet.png"
            alt=""
            width={1938}
            height={646}
            sizes="152vw"
            className={styles.geometryImg}
          />
        </div>
      </div>
      <div className={styles.glowRed} aria-hidden />
      <div className={styles.glowPurple} aria-hidden />

      <motion.div
        className={`container ${styles.grid}`}
        variants={staggerContainer(0.15)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div className={styles.brand} variants={fadeUpItem}>
          <Image
            src="/assets/logo.png"
            alt="The Melchizedek Healing Journal"
            width={291}
            height={99}
            sizes="(max-width: 640px) 240px, 27.5vw"
            className={styles.logo}
          />
          <p className={styles.tagline}>
            Author of Healing the Past Through the Melchizedek
            <br />
            Healing Methodology. Your Journey Starts Here
          </p>
          <a href="#contact" className={styles.social} aria-label="Follow on social media">
            <Image
              src="/assets/footer-social.svg"
              alt=""
              width={174}
              height={29.5}
              unoptimized
            />
          </a>
        </motion.div>

        <motion.nav className={styles.linksCol} variants={fadeUpItem} aria-label="Short links">
          <p className={styles.linksTitle}>Short Links</p>
          <ul className={styles.links}>
            {SHORT_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={styles.link}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Image
            src="/assets/footer-badges.png"
            alt=""
            width={303}
            height={32}
            sizes="(max-width: 640px) 220px, 15.8vw"
            className={styles.badges}
          />
        </motion.nav>

        <motion.div className={styles.newsletter} variants={fadeUpItem}>
          <p className={styles.newsletterCopy}>
            Sign up for exclusive reflections, emails, and announcements.
            <br />
            We never share your details anywhere else.
          </p>
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.p
                key="thanks"
                className={styles.thanks}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                role="status"
                aria-live="polite"
              >
                Thanks for subscribing!
              </motion.p>
            ) : (
              <motion.form
                key="form"
                className={styles.form}
                onSubmit={onSubmit}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <label className="sr-only" htmlFor="footer-name">
                  Full Name
                </label>
                <input
                  id="footer-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Full Name"
                  className={styles.input}
                />
                <div className={styles.emailWrap}>
                  <Image
                    src="/assets/footer-input.svg"
                    alt=""
                    width={253}
                    height={60}
                    unoptimized
                    className={styles.emailFrame}
                  />
                  <label className="sr-only" htmlFor="footer-email">
                    Email-Address
                  </label>
                  <input
                    id="footer-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="Email-Address"
                    className={`${styles.input} ${styles.emailInput}`}
                  />
                </div>
                <label className="sr-only" htmlFor="footer-phone">
                  Phone Number
                </label>
                <input
                  id="footer-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Phone Number"
                  className={styles.input}
                />
                <button type="submit" className={styles.submit}>
                  Submit Now
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      <div className={styles.bottomBar}>
        <div className={`container ${styles.bottomInner}`}>
          <p className={styles.copy}>
            <span className={styles.dot}>
              <Image
                src="/assets/footer-vector.svg"
                alt=""
                width={2.78}
                height={2.75}
                unoptimized
              />
            </span>
            © 2026 Todd M. Dobson. All rights reserved.
          </p>
          <button
            type="button"
            className={styles.backToTop}
            aria-label="Back to top"
            onClick={scrollToTop}
          >
            <Image
              src="/assets/arrow-forward.svg"
              alt=""
              width={24}
              height={24}
              unoptimized
              className={styles.upArrow}
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
