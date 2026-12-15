"use client";

import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import Reveal, { Capitulo } from "./Reveal";
import {
  CASAS,
  TIPOS,
  WHATSAPP_DISPLAY,
  mensagemWhatsApp,
  type Festa,
} from "@/data/site";

/**
 * Capítulo V — o cartão de confirmação (RSVP) do convite. Ele já chega
 * preenchido com tudo que a pessoa escolheu nos capítulos anteriores
 * (data na capa, casa no díptico, cardápio na noite) e vira a mensagem de
 * WhatsApp. As dúvidas moram no "verso do convite", dentro do mesmo
 * capítulo — sem seção de FAQ padrão.
 */
export default function Rsvp({
  festa,
  atualizar,
}: {
  festa: Festa;
  atualizar: (patch: Partial<Festa>) => void;
}) {
  return (
    <section id="rsvp" className="bg-papel-fundo px-4 py-24 sm:px-8 lg:pl-28">
      <div className="mx-auto max-w-4xl">
        <Capitulo
          numeral="V"
          rotulo="Confirme presença"
          titulo={
            <>
              Devolve o cartão
              <br />
              <span className="font-serif italic text-bronze">
                e a gente cuida do resto
              </span>
            </>
          }
        />

        <Reveal delay={0.1}>
          <div className="moldura-convite mt-14 bg-papel px-6 py-10 sm:px-12">
            <p className="text-center font-serif text-2xl italic text-bronze">
              Cartão de confirmação
            </p>

            {/* Resumo do que já foi escolhido no convite */}
            <dl className="mx-auto mt-8 grid max-w-2xl gap-x-8 gap-y-4 border-y border-bronze/30 py-6 text-sm sm:grid-cols-3">
              <Resumo rotulo="Data" valor={`${festa.mes} de ${festa.ano}`} href="#convite" />
              <Resumo
                rotulo="Casa"
                valor={festa.espaco ? CASAS[festa.espaco].nome : "em aberto"}
                href="#casas"
              />
              <Resumo
                rotulo="Cardápio"
                valor={festa.cardapio ?? "a escolher"}
                href="#noite"
              />
            </dl>

            <div className="mx-auto mt-9 max-w-2xl space-y-8">
              <div>
                <label
                  htmlFor="nome"
                  className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-bronze"
                >
                  Teu nome
                </label>
                <input
                  id="nome"
                  type="text"
                  autoComplete="name"
                  placeholder="Como a gente te chama?"
                  value={festa.nome}
                  onChange={(e) => atualizar({ nome: e.target.value })}
                  className="mt-2.5 w-full border-b-2 border-bronze/40 bg-transparent pb-2 font-serif text-2xl italic text-tinta outline-none transition-colors placeholder:text-tinta/35 focus:border-ouro-claro"
                />
              </div>

              <fieldset>
                <legend className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-bronze">
                  Que festa é essa?
                </legend>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {TIPOS.map((tipo) => (
                    <button
                      key={tipo}
                      type="button"
                      aria-pressed={festa.tipo === tipo}
                      onClick={() => atualizar({ tipo })}
                      className={`px-4 py-2.5 text-sm transition-colors ${
                        festa.tipo === tipo
                          ? "bg-tinta font-semibold text-ouro"
                          : "border border-bronze/40 text-tinta/75 hover:border-bronze hover:text-tinta"
                      }`}
                    >
                      {tipo}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div>
                <label
                  htmlFor="convidados"
                  className="flex items-baseline justify-between font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-bronze"
                >
                  Convidados, mais ou menos
                  <span className="font-display text-2xl normal-case tracking-normal text-tinta">
                    {festa.convidados}
                  </span>
                </label>
                <input
                  id="convidados"
                  type="range"
                  min={20}
                  max={200}
                  step={10}
                  value={festa.convidados}
                  onChange={(e) =>
                    atualizar({ convidados: Number(e.target.value) })
                  }
                  className="mt-3 w-full"
                />
                <p className="mt-1.5 text-xs text-tinta/60">
                  A casa da Andradas comporta até 200 convidados. Pra festa
                  maior ou pra capacidade da Imigração, pergunta pra gente no
                  WhatsApp.
                </p>
              </div>

              <a
                href={mensagemWhatsApp(festa)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-tinta px-6 py-4.5 font-mono text-[12px] font-semibold uppercase tracking-[0.24em] text-ouro transition-colors hover:bg-bronze hover:text-papel"
              >
                <MessageCircle size={19} aria-hidden="true" />
                Enviar confirmação no WhatsApp
              </a>
              <p className="text-center text-sm text-tinta/65">
                Cai direto no nosso WhatsApp, {WHATSAPP_DISPLAY} — com data,
                casa e cardápio já escritos. Sem compromisso: orçamento e
                disponibilidade a gente passa na conversa.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Verso do convite: as dúvidas */}
        <Reveal delay={0.1}>
          <div className="mx-auto mt-16 max-w-2xl">
            <p className="text-center font-mono text-[11px] font-semibold uppercase tracking-[0.32em] text-bronze">
              No verso do convite
            </p>
            <div className="mt-7 divide-y divide-bronze/25 border-y border-bronze/25">
              <Duvida
                pergunta="O que já vem incluso na festa completa?"
                resposta="Decoração, cerimonialista, DJ, garçons, segurança, iluminação, telão e espaço kids — além do salão e do cardápio escolhido (coquetel, galeto com massa, churrasco ou salmão com grelhados). Valores e disponibilidade a gente passa no WhatsApp, conforme data e número de convidados."
              />
              <Duvida
                pergunta="Qual a diferença entre as duas casas?"
                resposta="A da Andradas, 641 comporta até 200 convidados e tem pista espelhada com LED, lounge, escadaria iluminada e espaço kids completo. A da Cairú, 197 (Imigração) é climatizada, tem 14 lustres de cristal, câmara fria com 12 torneiras, cozinha equipada, gerador próprio e banheiros acessíveis. A capacidade dela a gente confirma na conversa."
              />
              <Duvida
                pergunta="Pra quando posso reservar?"
                resposta="A agenda de 2027 e 2028 já está aberta. Data boa de casamento e 15 anos voa — quanto antes tu confirmar presença no cartão aqui em cima, maior a chance de segurar o teu mês."
              />
              <Duvida
                pergunta="Onde ficam os espaços?"
                resposta="Os dois no Centro de Campo Bom/RS: Espaço A&A na R. dos Andradas, 641 e A&A Imigração na R. Cairú, 197. Perto um do outro — dá pra visitar os dois na mesma tarde."
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Resumo({
  rotulo,
  valor,
  href,
}: {
  rotulo: string;
  valor: string;
  href: string;
}) {
  return (
    <div className="text-center sm:text-left">
      <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-bronze">
        {rotulo}
      </dt>
      <dd className="mt-1 font-display text-lg text-tinta">
        {valor}{" "}
        <a
          href={href}
          className="align-middle font-sans text-xs font-medium text-bronze underline decoration-ouro underline-offset-4 hover:text-tinta"
        >
          mudar
        </a>
      </dd>
    </div>
  );
}

function Duvida({
  pergunta,
  resposta,
}: {
  pergunta: string;
  resposta: string;
}) {
  const [aberta, setAberta] = useState(false);
  return (
    <div>
      <button
        type="button"
        aria-expanded={aberta}
        onClick={() => setAberta((v) => !v)}
        className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-lg text-tinta"
      >
        {pergunta}
        <ChevronDown
          size={20}
          aria-hidden="true"
          className={`shrink-0 text-bronze transition-transform duration-300 ${aberta ? "rotate-180" : ""}`}
        />
      </button>
      {aberta && (
        <p className="pb-6 leading-relaxed text-tinta/75">{resposta}</p>
      )}
    </div>
  );
}
