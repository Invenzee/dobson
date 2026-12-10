"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { staggerContainer } from "@/components/ui/Reveal";
import styles from "./Header.module.css";

const NAV = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#books", label: "Books" },
  { href: "#contact", label: "Contact" },
] as const;

const ease = [0.22, 1, 0.36, 1] as const;

const overlayItem = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      if (y < 80 || menuOpen) {
        setHidden(false);
      } else if (y > lastY) {
        setHidden(true);
      } else {
        setHidden(false);
      }

      lastY = y;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <motion.header
      className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}
      initial={{ y: "-100%", opacity: 0 }}
      animate={{ y: hidden ? "-100%" : "0%", opacity: 1 }}
      transition={{
        duration: entered ? 0.45 : 0.8,
        delay: entered ? 0 : 0.2,
        ease,
      }}
      onAnimationComplete={() => setEntered(true)}
    >
      <div className={`container ${styles.inner}`}>
        <a href="#home" className={styles.logoLink} onClick={closeMenu}>
          <Image
            src="/assets/logo.png"
            alt="Healing the Past"
            width={291}
            height={99}
            className={styles.logo}
            priority
          />
        </a>

        <div className={styles.navGroup}>
          <nav className={styles.nav} aria-label="Primary">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className={styles.link}>
                {item.label}
              </a>
            ))}
          </nav>
          <Button variant="rect" href="#books">
            Buy Now
          </Button>
        </div>

        <button
          type="button"
          className={styles.burger}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={styles.bar} aria-hidden />
          <span className={styles.bar} aria-hidden />
          <span className={styles.bar} aria-hidden />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            className={styles.overlay}
            aria-label="Mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <motion.ul
              className={styles.overlayList}
              initial="hidden"
              animate="show"
              variants={staggerContainer(0.07, 0.12)}
            >
              {NAV.map((item) => (
                <motion.li key={item.href} variants={overlayItem}>
                  <a href={item.href} className={styles.overlayLink} onClick={closeMenu}>
                    {item.label}
                  </a>
                </motion.li>
              ))}
              <motion.li variants={overlayItem} className={styles.overlayCta}>
                <span onClick={closeMenu}>
                  <Button href="#books">Buy Now</Button>
                </span>
              </motion.li>
            </motion.ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
