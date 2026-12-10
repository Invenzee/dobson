import type { CSSProperties, ReactNode } from "react";

const base: CSSProperties = {
  display: "block",
  fontFamily: "var(--font-body)",
  fontSize: "var(--fs-eyebrow)",
  fontWeight: 400,
  letterSpacing: "var(--tracking-eyebrow)",
  textTransform: "uppercase",
  color: "var(--color-white)",
  lineHeight: 1.2,
};

/** Small uppercase, widely-tracked label that sits above section headings. */
export function Eyebrow({
  children,
  align = "left",
  className,
}: {
  children: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <span className={className} style={{ ...base, textAlign: align }}>
      {children}
    </span>
  );
}
