import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

/** Maroon banner with alpana ring pattern used at the top of inner pages. */
export default function PageHero({
  kicker,
  title,
  sub,
}: {
  kicker: string;
  title: ReactNode;
  sub: string;
}) {
  const reduce = useReducedMotion();
  return (
    <section className="page-hero">
      <div className="container page-hero__inner">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="kicker">{kicker}</span>
          <h1 className="page-hero__title">{title}</h1>
          <p className="page-hero__sub">{sub}</p>
        </motion.div>
      </div>
      <svg
        className="page-hero__wave"
        viewBox="0 0 1440 52"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 52 C 240 8, 480 8, 720 30 C 960 52, 1200 44, 1440 12 L1440 52 Z"
          fill="currentColor"
        />
      </svg>
    </section>
  );
}
