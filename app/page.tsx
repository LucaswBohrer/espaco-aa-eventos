"use client";

import { useCallback, useState } from "react";
import NavCapitulos from "@/components/NavCapitulos";
import Capa from "@/components/Capa";
import DuasCasas from "@/components/DuasCasas";
import Noite from "@/components/Noite";
import Selo from "@/components/Selo";
import Rsvp from "@/components/Rsvp";
import Verso from "@/components/Verso";
import type { Festa } from "@/data/site";

/**
 * O site é um convite de festa que se lê em capítulos (I–V), não uma landing
 * page: a capa pede a data, o díptico escolhe a casa, a noite escolhe o
 * cardápio — e o cartão RSVP herda tudo e vira a mensagem de WhatsApp.
 */
export default function Home() {
  const [festa, setFesta] = useState<Festa>({
    ano: 2027,
    mes: "Outubro",
    espaco: null,
    cardapio: null,
    tipo: "Casamento",
    convidados: 150,
    nome: "",
  });

  const atualizar = useCallback((patch: Partial<Festa>) => {
    setFesta((atual) => ({ ...atual, ...patch }));
  }, []);

  return (
    <>
      <NavCapitulos />
      <main>
        <Capa festa={festa} atualizar={atualizar} />
        <DuasCasas festa={festa} atualizar={atualizar} />
        <Noite festa={festa} atualizar={atualizar} />
        <Selo />
        <Rsvp festa={festa} atualizar={atualizar} />
      </main>
      <Verso />
    </>
  );
}
