"use client";

import { Check, MapPin, Star } from "lucide-react";
import Reveal, { Capitulo } from "./Reveal";
import { CASAS, type EspacoId, type Festa } from "@/data/site";

/**
 * Capítulo II — comparador em díptico: as duas casas frente a frente, sempre
 * visíveis, espelhadas em torno de um "ou" central. Nada de abas: compara-se
 * olhando os dois lados ao mesmo tempo, como duas portas abertas.
 */
export default function DuasCasas({
  festa,
  atualizar,
}: {
  festa: Festa;
  atualizar: (patch: Partial<Festa>) => void;
}) {
  return (
    <section id="casas" className="px-4 py-24 sm:px-8 lg:pl-28">
      <div className="mx-auto max-w-6xl">
        <Capitulo
          numeral="II"
          rotulo="As duas casas"
          titulo={
            <>
              Duas portas no Centro.
              <br />
              <span className="font-serif italic text-bronze">Qual é a tua?</span>
            </>
          }
        />
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-2xl leading-relaxed text-tinta/75">
            A mesma equipe, dois salões a poucas quadras um do outro. Olha os
            dois lados, escolhe a tua casa — ou deixa em aberto e decide
            conversando com a gente.
          </p>
        </Reveal>

        <div className="relative mt-14 grid gap-6 md:grid-cols-2 md:gap-0">
          <Casa
            id="andradas"
            festa={festa}
            atualizar={atualizar}
            lado="esquerdo"
          />
          <Casa
            id="imigracao"
            festa={festa}
            atualizar={atualizar}
            lado="direito"
          />
          {/* O "ou" entre as duas portas */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 z-10 hidden h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ouro bg-papel font-serif text-2xl italic text-bronze shadow-[0_10px_30px_rgba(80,65,27,.35)] md:flex"
          >
            ou
          </div>
        </div>

        <Reveal delay={0.1}>
          <p aria-live="polite" className="mt-8 text-center font-serif text-xl italic text-bronze">
            {festa.espaco
              ? `${CASAS[festa.espaco].nome} — escolha anotada no convite.`
              : "Nenhuma escolhida ainda — sem pressa, o convite guarda o lugar."}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Casa({
  id,
  festa,
  atualizar,
  lado,
}: {
  id: EspacoId;
  festa: Festa;
  atualizar: (patch: Partial<Festa>) => void;
  lado: "esquerdo" | "direito";
}) {
  const casa = CASAS[id];
  const escolhida = festa.espaco === id;
  const imigracao = id === "imigracao";
  const acento = imigracao ? "text-vinho-claro" : "text-ouro";
  const acentoBorda = imigracao ? "border-vinho-claro/50" : "border-ouro/50";

  return (
    <Reveal className="h-full">
      <article
        className={`flex h-full flex-col px-7 py-10 transition-shadow duration-300 sm:px-10 ${
          imigracao ? "bg-[#1d0f10]" : "bg-tinta"
        } ${lado === "esquerdo" ? "md:mr-0" : ""} ${
          escolhida
            ? "shadow-[inset_0_0_0_2px_var(--color-ouro),0_24px_50px_rgba(23,24,22,.35)]"
            : "shadow-[0_24px_50px_rgba(23,24,22,.25)]"
        }`}
      >
        <p className={`font-mono text-[11px] font-semibold uppercase tracking-[0.3em] ${acento}`}>
          {casa.apelido}
        </p>
        <h3 className="mt-3 font-display text-4xl text-papel">{casa.nome}</h3>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-papel/70">
          <MapPin size={15} aria-hidden="true" className={acento} />
          {casa.endereco} · Campo Bom/RS
        </p>
        <p className="mt-1 text-sm text-papel/70">
          {casa.instagram} · {casa.seguidores}
        </p>

        <dl className={`mt-8 space-y-4 border-y py-6 ${acentoBorda}`}>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-papel/55">
              Avaliação
            </dt>
            <dd className="flex items-center gap-1.5 text-right font-medium text-papel">
              <Star size={15} aria-hidden="true" className={acento} fill="currentColor" />
              {casa.avaliacao}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-papel/55">
              Capacidade
            </dt>
            <dd className="text-right font-medium text-papel">{casa.capacidade}</dd>
          </div>
        </dl>

        <ul className="mt-7 flex-1 space-y-3">
          {casa.estrutura.map((item) => (
            <li key={item} className="flex items-start gap-3 text-papel/85">
              <span aria-hidden="true" className={`mt-0.5 ${acento}`}>✦</span>
              {item}
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-pressed={escolhida}
          onClick={() => atualizar({ espaco: escolhida ? null : id })}
          className={`mt-10 inline-flex items-center justify-center gap-2 px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.24em] transition-colors ${
            escolhida
              ? "bg-ouro text-tinta"
              : `border ${acentoBorda} text-papel hover:bg-papel/10`
          }`}
        >
          {escolhida && <Check size={16} aria-hidden="true" />}
          {escolhida ? "É essa casa" : "Escolher esta casa"}
        </button>
      </article>
    </Reveal>
  );
}
