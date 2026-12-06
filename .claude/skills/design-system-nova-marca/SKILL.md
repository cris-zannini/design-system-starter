---
name: design-system-nova-marca
description: Cria o design system de uma marca ou produto novo a partir do template design-system-starter (Next.js + Tailwind CSS v4 + shadcn/ui). Use quando a pessoa pedir para "começar um design system", "aplicar a marca X", "trocar cores/fontes/radius do starter", "criar o tema da marca" ou quiser um catálogo de componentes com a identidade de uma marca nova. Não use para redesenhar componentes do shadcn nem para montar páginas de produto.
license: MIT
metadata:
  author: Cristiano Zannini
---

# Design system de marca nova (a partir do starter)

> Skill criada por **Cristiano Zannini**, licença MIT.
> Repositório: https://github.com/cris-zannini/design-system-starter

O starter é uma base neutra: **todos** os componentes do shadcn/ui (mais de 60) em
`components/ui/`, que só consomem variáveis CSS. Uma marca nova muda **tokens**, não
componentes. O resultado final é o catálogo `/design-system` rodando com a cara da marca.

Como o catálogo está organizado:

- `app/design-system/page.tsx`: índice com os tokens (cores, tipografia, arredondamento) e a
  lista de componentes por categoria.
- `app/design-system/[slug]/page.tsx`: uma página por componente, com o exemplo oficial do
  shadcn mostrando todas as variações.
- `app/design-system/registry.ts`: a lista de componentes (nome, descrição, categoria e qual
  exemplo carregar).
- `components/examples/`: os exemplos. São os oficiais (`@shadcn/<nome>-example`), exceto
  Message Scroller (reescrito) e Message/Trace (adaptados), que no original dependem do AI SDK.
- `components/providers.tsx`: tema claro/escuro (`next-themes`), Tooltip e avisos (Toast e
  Sonner). O botão de sol/lua no catálogo alterna o modo.

Repositório do template: `https://github.com/cris-zannini/design-system-starter`

## Regras que não se quebram

- **Só estes arquivos mudam por marca:** `app/globals.css` (tokens), `app/layout.tsx` (fontes,
  título, idioma), logo/favicon em `app/` e `public/`, e o texto de `app/page.tsx`.
- **Nunca edite `components/ui/*` para estilizar a marca.** Se o visual não sai só com tokens,
  o token está errado ou falta um token. (Única alteração feita pelo starter: idioma padrão do
  `calendar.tsx`, para corrigir um erro de hidratação. Ver passo 5.)
- Primitivo novo entra só com `npx shadcn@latest add <nome>`, nunca copiado à mão.
- Composição própria (ex.: card de produto) pode existir, montada com os primitivos.
- Não invente identidade: se a pessoa não deu cor, fonte ou logo, pergunte. Não preencha com
  um roxo "bonito" qualquer.

## Passo 0: onde estou?

Veja se a pasta atual já é uma cópia do starter (tem `components.json` e
`app/design-system/page.tsx`).

- **Já é:** siga para o passo 1 aqui mesmo.
- **Não é:** pergunte o nome do projeto e crie a cópia. Prefira o template do GitHub:
  ```bash
  gh repo create <nome> --template cris-zannini/design-system-starter --private --clone
  cd <nome> && npm install
  ```
  Sem `gh` ou sem conta no GitHub:
  ```bash
  git clone https://github.com/cris-zannini/design-system-starter <nome>
  cd <nome> && rm -rf .git && git init && npm install
  ```
  Confirme com a pessoa antes de criar repositório remoto (é público ou privado?).

## Passo 1: briefing da marca

Pergunte só o que faltar, de uma vez:

1. **Cor primária** (hex, ou "a cor da logo"). Opcional: cor de destaque secundária.
2. **Fontes:** uma para texto e, se houver, uma para títulos. Google Fonts facilita
   (`next/font/google`). Fonte própria: peça os arquivos `.woff2`.
3. **Arredondamento:** reto (0–0.25rem), médio (0.5–0.75rem) ou bem redondo (1rem+).
4. **Modo escuro:** precisa? (o starter já tem o bloco `.dark`)
5. **Logo e favicon:** arquivos (SVG de preferência).
6. **Idioma do site** (para `<html lang>`).
7. **Personalidade em 2–3 palavras** (ex.: "sóbria, institucional" ou "jovem, colorida").
   Isso decide neutros quentes x frios e o quanto o primário aparece.

Se a pessoa mandar um site, PDF ou manual de marca, extraia os valores de lá e mostre o que
entendeu antes de aplicar.

## Passo 2: tokens em `app/globals.css`

Trabalhe nos blocos `:root` (claro) e `.dark` (escuro). Mantenha o formato `oklch(L C H)`.

1. **Converta a cor da marca para OKLCH** com o script desta skill e anote o hex original num
   comentário ao lado:
   ```bash
   python3 .claude/skills/design-system-nova-marca/scripts/cores.py "#8C3B1E"
   # oklch(0.457 0.118 39.4)
   ```
   (Se a skill estiver instalada em `~/.claude/skills/`, use esse caminho.)
2. **Primário:** `--primary` recebe a cor da marca. `--primary-foreground` é branco quase puro
   (`oklch(0.985 0 0)`) se o primário for escuro (L < ~0.65), ou quase preto se for claro.
3. **Ring e sidebar:** `--ring` e `--sidebar-primary` acompanham o primário (o ring pode ter
   L um pouco maior). `--sidebar-primary-foreground` = `--primary-foreground`.
4. **Neutros:** por padrão ficam cinza (`C = 0`). Para dar temperatura, use croma bem baixo
   (C entre 0.005 e 0.015) em `--background`, `--muted`, `--secondary`, `--accent`, `--border`,
   `--input` e nos `-foreground`. Não passe disso: fundo colorido demais cansa e derruba
   contraste. Qual matiz (H) usar:
   - primário **vermelho, terracota, laranja ou rosa** (H de 0 a ~50, ou acima de ~340): não use
     o matiz do primário, porque em tons claros ele vira rosa. Use H ≈ 60–80 (creme) para neutros
     quentes, ou cinza puro;
   - primário **azul, verde, roxo**: o mesmo H do primário funciona (neutros frios ou
     levemente esverdeados);
   - em qualquer caso, olhe as amostras no catálogo: se o fundo parece "tingido", reduza C ou
     mude H.
5. **Destrutivo:** mantenha vermelho. Só ajuste se brigar com o primário (ex.: marca vermelha;
   aí puxe o destrutivo para um vermelho mais escuro e diferente).
6. **Gráficos (`--chart-1..5`):** comece pelo primário e varie o matiz em passos largos com L
   parecido, para as séries se distinguirem.
7. **Modo escuro:** não inverta cegamente. Fundo em L ≈ 0.14–0.18, cards um degrau acima,
   primário com L maior que no claro (≈ 0.70–0.80) para ter contraste sobre fundo escuro.
8. **Radius:** `--radius` com o valor do briefing. O resto da escala é derivado.

**Contraste mínimo (WCAG AA): 4.5:1.** O script confere os 10 pares de texto sobre fundo
(primário, texto, texto secundário sobre fundo e sobre `--muted`, cards, secundário, accent,
destrutivo e sidebar) no claro e no escuro, e sai com erro se algum falhar:

```bash
python3 .claude/skills/design-system-nova-marca/scripts/cores.py --check app/globals.css
```

Ajuste L, não o matiz, até tudo passar. O par mais frágil é `--muted-foreground` sobre
`--muted`: o valor padrão do shadcn (L 0.556) fica em 4.34:1, por isso o template usa 0.54.
Ao tingir os neutros da marca, confira esse par de novo.

### Sombras (opcional)

Se a marca pede elevação refinada, use os valores da skill `beautiful-shadows` como tokens
em vez de colar classes enormes em cada componente:

```css
@theme inline {
  --shadow-sm: 0px 2px 3px -1px rgba(0,0,0,0.1), 0px 1px 0px 0px rgba(25,28,33,0.02), 0px 0px 0px 1px rgba(25,28,33,0.08);
  --shadow-md: 0px 0px 0px 1px rgba(0,0,0,0.06), 0px 1px 1px -0.5px rgba(0,0,0,0.06), 0px 3px 3px -1.5px rgba(0,0,0,0.06), 0px 6px 6px -3px rgba(0,0,0,0.06), 0px 12px 12px -6px rgba(0,0,0,0.06), 0px 24px 24px -12px rgba(0,0,0,0.06);
}
```

Assim `shadow-sm` e `shadow-md` dos componentes já saem com a sombra nova.

## Passo 3: fontes em `app/layout.tsx`

O `globals.css` lê `--font-sans` (texto), `--font-heading` (títulos) e `--font-geist-mono`
(código). A fonte precisa ser registrada com **esse nome de variável**:

```tsx
import { Inter, Fraunces, Geist_Mono } from "next/font/google";

const sans = Inter({ variable: "--font-sans", subsets: ["latin"] });
const heading = Fraunces({ variable: "--font-heading-src", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

// <html lang="pt-BR" className={`${sans.variable} ${heading.variable} ${mono.variable} ...`}>
```

E no `@theme inline` do `globals.css`, aponte os títulos para a fonte deles:
`--font-heading: var(--font-heading-src);`. Sem fonte de título separada, deixe
`--font-heading: var(--font-sans);`.

Fonte própria: use `next/font/local` com os `.woff2` em `app/fonts/` e o mesmo `variable`.

Atualize também `metadata` (`title`, `description`) e `lang` no `<html>`.

## Passo 4: logo e favicon

- Favicon: substitua `app/favicon.ico` (ou coloque `app/icon.svg`, que o Next usa sozinho).
- Logo: salve em `public/` (ex.: `public/logo.svg`) e use no topo do catálogo e da home.
- Apague os SVGs de exemplo do Next em `public/` (`next.svg`, `vercel.svg` etc.) se não forem
  usados.

## Passo 5: home e catálogo

- `app/page.tsx`: troque o texto para o nome da marca e mantenha o link para `/design-system`.
- `app/design-system/page.tsx`: troque o título "Design System" pelo nome da marca, coloque a
  logo (`next/image`, `src="/logo.svg"`) e reescreva o subtítulo, que fala "deste starter". As
  seções de tokens já leem as variáveis e se atualizam sozinhas.
- Não edite os exemplos em `components/examples/` para "caber" a marca: eles são a prova de que
  os tokens funcionam em todos os componentes.
- **Idioma de datas:** o `Calendar` usa inglês por padrão. Se a marca é brasileira, passe
  `locale={ptBR}` (de `react-day-picker/locale`) nos calendários do produto, não no catálogo.
- Componente que o shadcn lançou depois e ainda não está aqui:
  ```bash
  npx shadcn@latest add <nome> @shadcn/<nome>-example
  mv components/<nome>-example.tsx components/examples/
  sed -i '' 's#"@/components/example"#"@/components/examples/example"#' components/examples/<nome>-example.tsx
  ```
  e acrescente uma linha em `app/design-system/registry.ts`. Se o `add` recriar
  `components/example.tsx`, apague-o (a cópia certa está em `components/examples/`).

## Passo 6: verificar

1. `npm run build` sem erro e `npm run lint` sem erros (os avisos que já vêm nos exemplos
   oficiais podem ficar). Numa cópia recém-clonada, `npx tsc` antes do primeiro build acusa
   `PageProps`/`LayoutProps` inexistentes: é normal, o Next gera esses tipos no build.
2. `cores.py --check` sem nenhuma FALHA.
3. `npm run dev` e abra `/design-system` **no claro e no escuro** (botão de sol/lua no canto).
   Passe pelos tokens e por pelo menos um componente de cada categoria; os que mais revelam
   problema de cor são Button, Badge, Alert, Tabs, Chart, Sidebar e Calendar.
4. Confira em largura de celular (≈ 375px) e desktop.
5. Rode o portão de qualidade da skill `no-ai-design-slop` sobre o catálogo: a marca está
   específica, ou virou um tema genérico? Algum token foi escolhido "por reflexo"?
6. Se a pessoa pedir revisão formal, use `audit-ai-design-slop` (só relatório, sem editar).

Aviso no console que **não** é problema da marca: no Calendar, um erro de hidratação citando
`fdprocessedid` vem de extensão do navegador (gerenciador de senhas); em janela anônima some.

## Entrega

Diga à pessoa, em linguagem simples:

- quais cores, fontes e radius foram aplicados (com o hex original de cada cor);
- os pares de contraste verificados e se passaram;
- o que ficou pendente (ex.: logo não enviada, fonte própria faltando);
- como ver: `npm run dev` e abrir `http://localhost:3000/design-system`.

Não faça commit nem push sem a pessoa pedir.
