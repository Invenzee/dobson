"use client";

import Image from "next/image";
import { useState, type CSSProperties, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, fadeUpItem, staggerContainer } from "@/components/ui/Reveal";
import styles from "./EbookDownload.module.css";

const cropStyle: CSSProperties = {
  position: "absolute",
  width: "176%",
  height: "121.39%",
  left: "-41%",
  top: "-11.77%",
  maxWidth: "none",
};

function CroppedBook({ className }: { className?: string }) {
  return (
    <div className={className ? `${styles.crop} ${className}` : styles.crop}>
      <Image
        src="/assets/book-mockup.png"
        alt=""
        width={1176}
        height={940}
        sizes="360px"
        className={styles.cropImg}
        style={cropStyle}
      />
    </div>
  );
}

export default function EbookDownload() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <section className={styles.section}>
      <div className={styles.overlay} aria-hidden />

      <div className={`container ${styles.inner}`}>
        <div className={styles.row}>
          <div className={styles.visual}>
            <motion.div
              className={styles.whiteCard}
              initial={{ x: -40, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />

            <motion.div
              className={styles.bookScene}
              initial={{ rotate: 0, scale: 0.8, opacity: 0 }}
              whileInView={{ rotate: -21.03, scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className={styles.bookBob}
                animate={{ y: [0, -8, 0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <CroppedBook className={styles.ghost} />
                <CroppedBook />
              </motion.div>
            </motion.div>
          </div>

          <div className={styles.copy}>
            <Reveal direction="right">
              <h2 className={styles.heading}>
                Download My <span className="accent">E-Book</span> From Amazon
              </h2>
              <p className={styles.lead}>
                Receive Healing the Past Through the Melchizedek Healing Methodology on Amazon
                Kindle. Leave your details and we will send you the link to begin your journey
                inward.
              </p>
            </Reveal>

            <motion.form
              className={styles.form}
              onSubmit={handleSubmit}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={staggerContainer(0.1, 0.15)}
            >
              <motion.div className={styles.field} variants={fadeUpItem}>
                <label htmlFor="ebook-email" className="sr-only">
                  Email Address
                </label>
                <input
                  id="ebook-email"
                  className={styles.input}
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  placeholder="Email Address"
                />
              </motion.div>
              <motion.div className={styles.field} variants={fadeUpItem}>
                <label htmlFor="ebook-phone" className="sr-only">
                  Phone Number
                </label>
                <input
                  id="ebook-phone"
                  className={styles.input}
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  placeholder="Phone Number"
                />
              </motion.div>
              <motion.div variants={fadeUpItem}>
                <button className={styles.submit} type="submit">
                  Submit
                </button>
              </motion.div>
            </motion.form>

            <AnimatePresence>
              {submitted && (
                <motion.p
                  className={styles.success}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  Thank you! Check your inbox.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
