"use client";

import { Check } from "lucide-react";
import Reveal, { Capitulo } from "./Reveal";
import { CARDAPIOS, INCLUSO, type Festa } from "@/data/site";

/**
 * Capítulo III — a festa contada na ordem em que ela acontece, como o
 * programa impresso da noite. Os serviços inclusos não viram lista de
 * "diferenciais": eles aparecem no momento em que o convidado os vive.
 * O fundo preto é a noite caindo; o violeta áureo (#9652F2) entra só como
 * luz da pista LED.
 */
export default function Noite({
  festa,
  atualizar,
}: {
  festa: Festa;
  atualizar: (patch: Partial<Festa>) => void;
}) {
  return (
    <section id="noite" className="relative overflow-hidden bg-tinta px-4 py-24 sm:px-8 lg:pl-28">
      {/* Luz da pista */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[34rem] w-[60rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, var(--color-pista), transparent)",
        }}
      />
      <div className="relative mx-auto max-w-4xl">
        <Capitulo
          numeral="III"
          rotulo="A noite"
          escuro
          titulo={
            <>
              Como a tua festa
              <br />
              <span className="font-serif italic text-ouro">acontece</span>
            </>
          }
        />
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-2xl leading-relaxed text-papel/75">
            Festa completa é isso: tu chega de convidado da tua própria festa.
            Decoração, equipe e organização já estão de pé quando a porta abre.
          </p>
        </Reveal>

        <ol className="relative mt-16 space-y-14 border-l border-ouro/30 pl-8 sm:pl-12">
          <Momento
            quando="A chegada"
            titulo="A escadaria iluminada recebe"
            texto="Lounge com lustre, decoração montada no teu tema e a cerimonialista cuidando de cada entrada. Na casa da Cairú, são 14 lustres de cristal sobre mesas e cadeiras Tiffany — e o salão climatizado, com gerador próprio, pra noite não parar por nada."
          />
          <Momento
            quando="O jantar"
            titulo="Quatro cardápios, um deles é o teu"
            texto="Marca o que fez teu olho brilhar — ele vai junto no pedido de orçamento. Cozinha equipada nas duas casas; na Imigração, ainda tem câmara fria com 12 torneiras."
          >
            <div
              role="radiogroup"
              aria-label="Cardápio"
              className="mt-6 grid gap-3 sm:grid-cols-2"
            >
              {CARDAPIOS.map((c) => {
                const ativo = festa.cardapio === c.nome;
                return (
                  <button
                    key={c.nome}
                    type="button"
                    role="radio"
                    aria-checked={ativo}
                    onClick={() =>
                      atualizar({ cardapio: ativo ? null : c.nome })
                    }
                    className={`border px-5 py-4 text-left transition-colors ${
                      ativo
                        ? "border-ouro bg-ouro/15"
                        : "border-papel/25 hover:border-ouro/70"
                    }`}
                  >
                    <span className="flex items-center justify-between font-display text-lg text-papel">
                      {c.nome}
                      {ativo && (
                        <Check size={18} aria-hidden="true" className="text-ouro" />
                      )}
                    </span>
                    <span className="mt-1 block font-serif text-base italic text-papel/65">
                      {c.detalhe}
                    </span>
                  </button>
                );
              })}
            </div>
          </Momento>
          <Momento
            quando="A pista"
            titulo="Espelhada, com LED e DJ"
            texto="É aqui que a noite vira memória: pista espelhada, iluminação de pista, telão com as tuas fotos e o DJ segurando a energia até o último convidado pedir a saideira."
          />
          <Momento
            quando="As crianças"
            titulo="Espaço kids de verdade"
            texto="Brinquedos pra várias idades, pra criançada gastar a energia enquanto os adultos aproveitam a festa — sem ninguém precisar ir embora cedo."
          />
          <Momento
            quando="A noite inteira"
            titulo="Equipe completa, do início ao fim"
            texto="Garçons servindo, segurança na porta e a organização rodando nos bastidores. Tu só precisa estar presente."
          >
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Incluso nos pacotes">
              {INCLUSO.map((item) => (
                <li
                  key={item}
                  className="border border-ouro/45 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ouro"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-papel/60">
              Tudo isso já vem incluso nos pacotes de festa completa.
            </p>
          </Momento>
        </ol>
      </div>
    </section>
  );
}

function Momento({
  quando,
  titulo,
  texto,
  children,
}: {
  quando: string;
  titulo: string;
  texto: string;
  children?: React.ReactNode;
}) {
  return (
    <li className="relative">
      <span
        aria-hidden="true"
        className="absolute -left-8 top-1.5 flex h-4 w-4 -translate-x-1/2 items-center justify-center sm:-left-12"
      >
        <span className="h-2.5 w-2.5 rotate-45 bg-ouro" />
      </span>
      <Reveal>
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.32em] text-ouro">
          {quando}
        </p>
        <h3 className="mt-2 font-display text-3xl text-papel">{titulo}</h3>
        <p className="mt-3 max-w-2xl leading-relaxed text-papel/75">{texto}</p>
        {children}
      </Reveal>
    </li>
  );
}
