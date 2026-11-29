"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#/<>*";

// reveals the label letter by letter through random characters
function useScramble(text, enabled) {
  const [display, setDisplay] = useState(text);
  const timer = useRef(null);

  function scramble() {
    if (!enabled) return;
    clearInterval(timer.current);
    let frame = 0;
    timer.current = setInterval(() => {
      frame += 1;
      const revealed = Math.floor(frame / 2);
      setDisplay(
        text
          .split("")
          .map((ch, i) => (i < revealed || ch === "_" || ch === " " ? ch : CHARS[Math.floor(Math.random() * CHARS.length)]))
          .join("")
      );
      if (revealed >= text.length) {
        clearInterval(timer.current);
        setDisplay(text);
      }
    }, 30);
  }

  useEffect(() => () => clearInterval(timer.current), []);
  return [display, scramble];
}

const variants = {
  primary: "btn-shine overflow-hidden bg-violet-glow hover:shadow-[0_0_30px_var(--color-violet-glow)]",
  secondary: "btn-orbit hover:text-cyan-glow hover:shadow-[0_0_24px_rgba(46,196,241,0.25)]",
};

export default function CtaButton({ href, label, variant = "primary", onClick }) {
  const reduceMotion = useReducedMotion();
  const [display, scramble] = useScramble(label, !reduceMotion);

  // magnetic pull
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15 });
  const springY = useSpring(y, { stiffness: 200, damping: 15 });

  function handleMove(e) {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.3);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.3);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  const className = `relative inline-flex items-center rounded-xl px-5 py-3 font-mono text-xs tracking-[0.15em] text-star transition-[box-shadow,color] duration-300 md:px-8 md:py-3.5 md:text-sm md:tracking-[0.2em] ${variants[variant]}`;

  const content = (
    <span aria-hidden="true" className="relative">
      {display}
    </span>
  );

  return (
    <motion.div
      style={{ x: springX, y: springY }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onPointerEnter={scramble}
      className="inline-block"
    >
      {href ? (
        <Link href={href} aria-label={label} className={className}>
          {content}
        </Link>
      ) : (
        <button type="button" onClick={onClick} aria-label={label} className={className}>
          {content}
        </button>
      )}
    </motion.div>
  );
}