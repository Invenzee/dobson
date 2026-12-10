import Image from "next/image";
import type { ReactNode } from "react";
import styles from "./Button.module.css";

type ButtonProps = {
  href?: string;
  children: ReactNode;
  /** "pill" = large rounded CTA with arrow; "rect" = compact square header button */
  variant?: "pill" | "rect";
  size?: "lg" | "md";
  withArrow?: boolean;
  type?: "button" | "submit";
  className?: string;
};

export function Button({
  href,
  children,
  variant = "pill",
  size = "lg",
  withArrow = variant === "pill",
  type = "button",
  className,
}: ButtonProps) {
  const cls = [styles.btn, styles[variant], styles[size], className].filter(Boolean).join(" ");
  const content = (
    <>
      <span className={styles.label}>{children}</span>
      {withArrow && (
        <Image className={styles.arrow} src="/assets/arrow-forward.svg" alt="" width={24} height={24} aria-hidden />
      )}
    </>
  );
  if (href) {
    return (
      <a href={href} className={cls}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} className={cls}>
      {content}
    </button>
  );
}
