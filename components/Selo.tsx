"use client";

import Reveal, { Capitulo } from "./Reveal";

/**
 * Capítulo IV — a prova como selo postal carimbado no convite: o
 * tricampeonato vira selo serrilhado rotacionado, e as avaliações das duas
 * casas viram carimbos. Nada de faixa de "números" genérica.
 */
export default function Selo() {
  return (
    <section id="selo" className="px-4 py-24 sm:px-8 lg:pl-28">
      <div className="mx-auto max-w-6xl">
        <Capitulo
          numeral="IV"
          rotulo="O selo"
          titulo={
            <>
              Três anos seguidos
              <br />
              <span className="font-serif italic text-bronze">
                o melhor da região
              </span>
            </>
          }
        />

        <div className="mt-14 grid items-center gap-14 lg:grid-cols-[1fr_auto]">
          <Reveal>
            <div className="max-w-xl">
              <p className="font-display text-7xl leading-none text-tinta sm:text-8xl">
                3<span className="text-ouro-claro">×</span>
              </p>
              <p className="mt-5 text-lg leading-relaxed text-tinta/80">
                <strong>Melhor Espaço de Eventos de Sapiranga e Campo Bom</strong>{" "}
                no Prêmio Revista Sabores do Sul — em{" "}
                <strong>2024, 2025 e 2026</strong>. Tricampeão não se compra:
                se constrói festa após festa, com quem volta e indica.
              </p>
              <p className="mt-4 leading-relaxed text-tinta/70">
                E quem festejou avaliou: as duas casas somam avaliações de
                quem já casou, debutou e comemorou com a gente.
              </p>

              <div className="mt-9 flex flex-wrap gap-5">
                <Carimbo
                  rotacao="-rotate-3"
                  linha1="4,8★ no Google"
                  linha2="112 avaliações · Andradas"
                />
                <Carimbo
                  rotacao="rotate-2"
                  linha1="4,9★ no Google"
                  linha2="14 avaliações · Imigração"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mx-auto w-fit -rotate-3">
              <div className="selo-serrilhado bg-tinta px-10 py-9 text-center shadow-[0_24px_50px_rgba(23,24,22,.35)]">
                <div className="border border-ouro/60 px-8 py-7">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.34em] text-ouro">
                    Prêmio Revista
                  </p>
                  <p className="mt-2 font-display text-3xl leading-tight text-papel">
                    Sabores
                    <br />
                    do Sul
                  </p>
                  <p aria-hidden="true" className="mt-3 text-ouro">
                    ✦ ✦ ✦
                  </p>
                  <p className="mt-3 font-serif text-xl italic text-papel/85">
                    Melhor Espaço de Eventos
                  </p>
                  <p className="mt-2 font-mono text-[11px] font-semibold tracking-[0.28em] text-ouro">
                    2024 · 2025 · 2026
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Carimbo({
  rotacao,
  linha1,
  linha2,
}: {
  rotacao: string;
  linha1: string;
  linha2: string;
}) {
  return (
    <div
      className={`${rotacao} border-2 border-vinho/70 px-5 py-3 text-center text-vinho opacity-90`}
    >
      <p className="font-display text-xl leading-none">{linha1}</p>
      <p className="mt-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em]">
        {linha2}
      </p>
    </div>
  );
}
