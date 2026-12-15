# Espaço A&A Eventos — site conceito (prospecção)

Esboço vivo **local**, para avaliação de layout. Sem push, sem deploy, ninguém
contatado. Repo futuro `LucaswBohrer/espaco-aa-eventos` só após aprovação.

## Arquitetura: o site é um convite, não uma landing page

Quebra deliberada do esqueleto hero → explorador em abas → seção escura →
formulário → FAQ/local → footer usado nos conceitos anteriores:

| Padrão antigo | Aqui |
|---|---|
| Hero headline + CTA + linha de prova | **Capa de convite impresso** (moldura dupla, monograma real) com a **data em primeiro plano**: escolher mês/ano de 2027–2028 é a primeira interação |
| Explorador em abas + detalhe | **Díptico frente a frente**: as duas casas sempre visíveis, espelhadas em torno de um "ou" central |
| Seção escura de serviços | **Programa da noite**: a festa contada na ordem em que acontece (chegada → jantar → pista → crianças → noite inteira); os inclusos aparecem no momento em que são vividos |
| Faixa de números/prova | **Selo postal serrilhado** do tricampeonato + avaliações como carimbos rotacionados |
| Formulário de orçamento | **Cartão RSVP** que herda data, casa e cardápio escolhidos nos capítulos anteriores e vira a mensagem de WhatsApp |
| FAQ + local + footer padrão | Dúvidas no **verso do convite**, dentro do capítulo do RSVP; endereços no verso final |
| Header clássico | **Fio lateral de capítulos** (I–V em numerais romanos) no desktop; menu "programa da noite" em tela cheia no mobile |

Estado único da festa (`data/site.ts` + `app/page.tsx`): ano/mês (capa) →
casa (díptico) → cardápio (noite) → tipo/convidados/nome (RSVP) →
`wa.me/5551995628162` com tudo escrito na mensagem.

## Paleta (proporção áurea, método @jorgedaweb)

Cor principal da marca: dourado do logo **#D1AA47** (H 43,0° · S 60,0% · V 82,0% HSV).

- **Destaque** = matiz − 137,5° (43,0° → 265,5°) e brilho 95% → **#9652F2**
  (violeta — usado só como luz da pista LED no capítulo da noite).
- **Claro** = saturação 61,8% e brilho 81% → **#CFAA4F** (≈ o próprio dourado).
- **Escuro** = brilho × 0,382 (82,0% → 31,3%) → **#50411B** (bronze).
- Cores reais amostradas do logo: preto **#171816** e vermelho **#9C2326**
  (acento só da casa Imigração; claro áureo dele: **#CF4F52**).
- Desvio documentado: papel do convite **#F6EEDD** = dourado clareado/
  dessaturado até virar papel; sem ele o conceito não existe.

## Conteúdo

Somente fatos da pesquisa de 15/12/2026 (`../pesquisa.md`): dois espaços
(Andradas 641, até 200 convidados, 4,8★/112; Cairú 197, 4,9★/14, capacidade
**não publicada** — o site diz isso), festa completa, 4 cardápios, agenda
2027/2028, tricampeão Prêmio Revista Sabores do Sul 2024/2025/2026.
Sem preço, sem depoimento inventado, sem foto falsa (só o logo real,
150×150, embutido como data URI em `data/logo.ts`).

## Autoria e remoção (marca d'água em camadas)

1. **Canvas runtime** — `components/SurfaceFinish.tsx` desenha a marca
   d'água diagonal em tempo de execução (não existe como arquivo).
2. **Selo fixo** — "Esboço conceito · Lucas Bohrer" no canto inferior.
3. **Meta** — `authors`/`creator`/`publisher`/`copyright` em `app/layout.tsx`.
4. **Console** — assinatura no console do navegador (mesmo componente).
5. **LICENSE + este README**.

Remoção (após contrato): apagar `components/SurfaceFinish.tsx` e sua chamada
em `app/layout.tsx`, remover os campos de meta de autoria, substituir
LICENSE/README. Nenhuma outra parte do site depende dessas camadas.

## Rodar

```bash
npm install
npm run dev    # desenvolvimento
npm run lint && npm run typecheck && npm run build
node scripts/screenshots.mjs http://localhost:3212
```
