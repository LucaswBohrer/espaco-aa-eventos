"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { MESES, type Festa } from "@/data/site";
import { LOGO_AEA } from "@/data/logo";

/**
 * Capítulo I — a capa do convite. Não é um hero: é o convite impresso, com
 * moldura dupla, monograma real da casa e a DATA em primeiro plano — quem
 * chega já escolhe mês e ano (agenda 2027/2028), e essa escolha viaja pelo
 * site inteiro até o cartão de confirmação.
 */
export default function Capa({
  festa,
  atualizar,
}: {
  festa: Festa;
  atualizar: (patch: Partial<Festa>) => void;
}) {
  const reduzir = useReducedMotion();
  const entrada = (delay: number) =>
    reduzir
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="convite" className="relative px-4 pb-10 pt-20 sm:px-8 lg:pl-28 lg:pt-10">
      <div className="moldura-convite mx-auto flex min-h-[calc(100svh-7rem)] max-w-5xl flex-col items-center justify-center px-5 py-10 text-center sm:px-12">
        <motion.p
          {...entrada(0)}
          className="font-mono text-[11px] font-semibold uppercase tracking-[0.42em] text-bronze"
        >
          Campo Bom · Rio Grande do Sul
        </motion.p>

        <motion.div {...entrada(0.12)} className="mt-6">
          <Image
            src={LOGO_AEA}
            alt="Logo do Espaço A&A Eventos e A&A Imigração"
            width={108}
            height={108}
            priority
            className="rounded-full shadow-[0_18px_40px_rgba(80,65,27,.35)] ring-2 ring-ouro ring-offset-4 ring-offset-papel"
          />
        </motion.div>

        <motion.p
          {...entrada(0.24)}
          className="mt-7 font-serif text-2xl italic text-bronze sm:text-3xl"
        >
          Vocês estão convidados
        </motion.p>

        <motion.h1
          {...entrada(0.36)}
          className="mt-3 max-w-3xl font-display text-[13vw] leading-[1.04] text-tinta sm:text-6xl"
        >
          Sua festa,
          <br />
          do seu jeito.
        </motion.h1>

        <motion.p
          {...entrada(0.48)}
          className="mt-6 max-w-xl text-base leading-relaxed text-tinta/75 sm:text-lg"
        >
          Somos especialistas em realizar sonhos: casamento, 15 anos, festa
          infantil, formatura e corporativo — em duas casas no Centro da
          cidade, com a festa completa cuidada pela gente.
        </motion.p>

        {/* A data em primeiro plano */}
        <motion.div {...entrada(0.6)} className="mt-9 w-full max-w-2xl">
          <div className="flex items-center gap-4 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-bronze">
            <span aria-hidden="true" className="h-px flex-1 bg-bronze/35" />
            Primeiro, a data
            <span aria-hidden="true" className="h-px flex-1 bg-bronze/35" />
          </div>
          <p className="mt-3 text-sm text-tinta/70">
            Agenda de <strong className="text-tinta">2027 e 2028</strong> aberta.
            Marca o mês que tu imagina — a gente guarda ele até o fim do convite.
          </p>

          <div
            role="radiogroup"
            aria-label="Ano da festa"
            className="mt-6 flex justify-center gap-3"
          >
            {[2027, 2028].map((ano) => (
              <button
                key={ano}
                type="button"
                role="radio"
                aria-checked={festa.ano === ano}
                onClick={() => atualizar({ ano })}
                className={`px-8 py-2.5 font-display text-xl transition-colors ${
                  festa.ano === ano
                    ? "bg-tinta text-ouro"
                    : "border border-bronze/45 text-bronze hover:border-bronze"
                }`}
              >
                {ano}
              </button>
            ))}
          </div>

          <div
            role="radiogroup"
            aria-label="Mês da festa"
            className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4"
          >
            {MESES.map((mes) => (
              <button
                key={mes}
                type="button"
                role="radio"
                aria-checked={festa.mes === mes}
                onClick={() => atualizar({ mes })}
                className={`px-2 py-2.5 text-sm transition-colors ${
                  festa.mes === mes
                    ? "bg-ouro font-semibold text-tinta"
                    : "border border-bronze/30 text-tinta/75 hover:border-bronze hover:text-tinta"
                }`}
              >
                {mes}
              </button>
            ))}
          </div>

          <p aria-live="polite" className="mt-5 font-serif text-xl italic text-bronze">
            {festa.mes} de {festa.ano} — anotado no convite.
          </p>
        </motion.div>

        <motion.a
          {...entrada(0.72)}
          href="#casas"
          className="mt-8 inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-bronze transition-colors hover:text-tinta"
        >
          Abrir o convite
          <ArrowDown size={16} aria-hidden="true" className="animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}
