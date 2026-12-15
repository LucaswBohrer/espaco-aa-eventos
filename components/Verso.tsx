"use client";

import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { CASAS, WHATSAPP, WHATSAPP_DISPLAY } from "@/data/site";
import { LOGO_AEA } from "@/data/logo";

/** O verso do convite: endereços, instagrams e o WhatsApp — sem rodapé padrão. */
export default function Verso() {
  return (
    <footer className="bg-tinta px-4 pb-28 pt-16 text-papel sm:px-8 lg:pl-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <Image
            src={LOGO_AEA}
            alt="Logo do Espaço A&A Eventos e A&A Imigração"
            width={84}
            height={84}
            className="rounded-full ring-1 ring-ouro"
          />
          <p className="mt-6 font-serif text-2xl italic text-ouro">
            “Especialistas em realizar sonhos.”
          </p>
        </div>

        <div className="mt-12 grid gap-10 border-t border-ouro/25 pt-10 text-center sm:grid-cols-3 sm:text-left">
          {(["andradas", "imigracao"] as const).map((id) => (
            <div key={id}>
              <p className="font-display text-xl">{CASAS[id].nome}</p>
              <p className="mt-2 text-sm leading-relaxed text-papel/70">
                {CASAS[id].endereco}
                <br />
                Campo Bom/RS
              </p>
              <a
                href={`https://instagram.com/${CASAS[id].instagram.slice(1)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm font-medium text-ouro underline-offset-4 hover:underline"
              >
                {CASAS[id].instagram}
              </a>
            </div>
          ))}
          <div>
            <p className="font-display text-xl">Orçamento</p>
            <p className="mt-2 text-sm leading-relaxed text-papel/70">
              Agenda 2027 e 2028 aberta.
              <br />
              Chama a gente no WhatsApp:
            </p>
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 border border-ouro/60 px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ouro transition-colors hover:bg-ouro hover:text-tinta"
            >
              <MessageCircle size={16} aria-hidden="true" />
              {WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>

        <p className="mt-12 text-center font-mono text-[10px] uppercase tracking-[0.24em] text-papel/45">
          Espaço A&amp;A Eventos · Campo Bom/RS · Tricampeão Prêmio Revista
          Sabores do Sul 2024–2026
        </p>
      </div>
    </footer>
  );
}
