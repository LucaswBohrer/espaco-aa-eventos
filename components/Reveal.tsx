"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export default function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduzir = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduzir ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Cabeçalho de capítulo do convite: numeral romano + fio + título. */
export function Capitulo({
  numeral,
  rotulo,
  titulo,
  escuro = false,
}: {
  numeral: string;
  rotulo: string;
  titulo: ReactNode;
  escuro?: boolean;
}) {
  return (
    <Reveal>
      <div
        className={`flex items-center gap-4 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] ${
          escuro ? "text-ouro" : "text-bronze"
        }`}
      >
        <span className="font-display text-base tracking-normal">{numeral}</span>
        <span
          aria-hidden="true"
          className={`h-px flex-1 ${escuro ? "bg-ouro/40" : "bg-bronze/35"}`}
        />
        <span>{rotulo}</span>
      </div>
      <h2
        className={`mt-6 font-display text-4xl leading-[1.08] sm:text-5xl ${
          escuro ? "text-papel" : "text-tinta"
        }`}
      >
        {titulo}
      </h2>
    </Reveal>
  );
}
