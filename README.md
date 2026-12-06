# Design System Starter

Base neutra em [shadcn/ui](https://ui.shadcn.com) (Next.js + Tailwind CSS v4) para clonar a cada
marca/produto novo, em vez de montar o design system do zero toda vez.

## Como usar numa marca nova

1. No GitHub, clique em **Use this template** neste repo (ou `gh repo create --template`).
2. Edite `app/globals.css` — é o único arquivo que muda por marca: cor primária, radius, fontes
   (blocos `:root` e `.dark`).
3. Troque a logo/favicon em `app/` e `public/`.
4. Rode `npm run dev` e confira `/design-system` — o catálogo de componentes não precisa mudar.

## Com o Claude Code

Este repositório traz a skill `design-system-nova-marca` em [.claude/skills/](.claude/skills/), junto com as
skills de qualidade de design que ela usa. Abra o projeto no Claude Code e peça, por exemplo,
"aplica a marca X neste starter": ele pergunta cores, fontes, radius e logo, edita os tokens e
confere o resultado no catálogo. Para usar as skills em qualquer pasta, veja
[.claude/skills/README.md](.claude/skills/README.md).

## Comandos

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — build de produção
- `npx shadcn@latest add <componente>` — traz um primitivo novo do shadcn

## Regra da biblioteca

Todo primitivo em `components/ui/` vem do shadcn via `npx shadcn add` — nunca copiado à mão.
Composição própria (ex.: um card de produto) é permitida, desde que montada a partir desses
primitivos, nunca duplicando o que o shadcn já oferece. Ver `app/design-system/page.tsx` para o
catálogo vivo.
