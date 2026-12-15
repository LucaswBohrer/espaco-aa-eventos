"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { LOGO_AEA } from "@/data/logo";

export const CAPITULOS = [
  { id: "convite", numeral: "I", rotulo: "O convite" },
  { id: "casas", numeral: "II", rotulo: "As duas casas" },
  { id: "noite", numeral: "III", rotulo: "A noite" },
  { id: "selo", numeral: "IV", rotulo: "O selo" },
  { id: "rsvp", numeral: "V", rotulo: "Confirme presença" },
];

/**
 * Navegação como programa da noite: fio lateral fixo com os capítulos em
 * numerais romanos (desktop) e menu de tela cheia em papel (mobile).
 * Não há header clássico — a capa do convite é a entrada.
 */
export default function NavCapitulos() {
  const [ativo, setAtivo] = useState("convite");
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) setAtivo(e.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const c of CAPITULOS) {
      const el = document.getElementById(c.id);
      if (el) observador.observe(el);
    }
    return () => observador.disconnect();
  }, []);

  return (
    <>
      {/* Fio lateral — desktop */}
      <nav
        aria-label="Capítulos do convite"
        className="fixed left-0 top-0 z-50 hidden h-full w-20 flex-col items-center justify-center lg:flex"
      >
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-[12%] h-[76%] w-px -translate-x-1/2 bg-bronze/30"
        />
        <ul className="relative flex flex-col gap-9">
          {CAPITULOS.map((c) => (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                aria-current={ativo === c.id ? "true" : undefined}
                className="group flex flex-col items-center gap-1.5"
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full border font-display text-[13px] transition-all duration-300 ${
                    ativo === c.id
                      ? "border-ouro bg-tinta text-ouro"
                      : "border-bronze/40 bg-papel text-bronze group-hover:border-bronze"
                  }`}
                >
                  {c.numeral}
                </span>
                <span
                  className={`max-w-14 text-center font-mono text-[8px] font-semibold uppercase leading-tight tracking-[0.14em] transition-opacity ${
                    ativo === c.id ? "text-bronze opacity-100" : "opacity-0 group-hover:opacity-70"
                  }`}
                >
                  {c.rotulo}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Barra mínima — mobile */}
      <div className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-bronze/20 bg-papel/92 px-4 py-2.5 backdrop-blur lg:hidden">
        <a href="#convite" className="flex items-center gap-2.5">
          <Image
            src={LOGO_AEA}
            alt="Logo Espaço A&A Eventos"
            width={34}
            height={34}
            className="rounded-full ring-1 ring-ouro"
          />
          <span className="font-display text-[15px] tracking-wide">
            Espaço A&amp;A
          </span>
        </a>
        <button
          type="button"
          onClick={() => setAberto(true)}
          aria-label="Abrir menu"
          className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze"
        >
          Capítulos <Menu size={20} aria-hidden="true" />
        </button>
      </div>

      {aberto && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-papel px-8 py-6 lg:hidden">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-bronze">
              Programa da noite
            </span>
            <button
              type="button"
              onClick={() => setAberto(false)}
              aria-label="Fechar menu"
              className="text-bronze"
            >
              <X size={26} aria-hidden="true" />
            </button>
          </div>
          <ul className="mt-14 flex flex-col gap-7">
            {CAPITULOS.map((c) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  onClick={() => setAberto(false)}
                  className="flex items-baseline gap-5"
                >
                  <span className="w-10 font-display text-xl text-ouro-claro">
                    {c.numeral}
                  </span>
                  <span className="font-display text-3xl text-tinta">
                    {c.rotulo}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-auto font-serif text-xl italic text-bronze">
            “Sua festa, do seu jeito!”
          </p>
        </div>
      )}
    </>
  );
}
