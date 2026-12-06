# Skills deste repositório

Skills do Claude Code que acompanham o starter. Quem abre este repositório (ou uma cópia dele)
no Claude Code já tem todas disponíveis, sem instalar nada.

| Skill | Para que serve | Origem |
|---|---|---|
| `design-system-nova-marca` | Aplica uma marca nova ao starter: tokens de cor, fontes, radius, logo, e verifica o resultado. É a skill principal. | Cristiano Zannini (MIT) |
| `no-ai-design-slop` | Portão de qualidade usado no passo de verificação: evita escolhas genéricas e defeitos de UI. | [MengTo/Skills](https://github.com/MengTo/Skills) (MIT) |
| `audit-ai-design-slop` | Revisão formal só com relatório, quando pedida. Lê o `ARTICLE.md` de `no-ai-design-slop`, por isso as duas ficam lado a lado. | [MengTo/Skills](https://github.com/MengTo/Skills) (MIT) |
| `beautiful-shadows` | Valores de sombra usados como tokens opcionais de elevação. | [MengTo/Skills](https://github.com/MengTo/Skills) (MIT) |

## Usar em qualquer projeto (fora deste repositório)

Para ter as skills disponíveis em todo lugar, inclusive para criar uma cópia nova do starter
a partir de uma pasta vazia, copie as pastas para as skills pessoais do Claude Code:

```bash
git clone https://github.com/cris-zannini/design-system-starter
cp -R design-system-starter/.claude/skills/{design-system-nova-marca,no-ai-design-slop,audit-ai-design-slop,beautiful-shadows} ~/.claude/skills/
```

Depois é só pedir ao Claude algo como "cria o design system da marca X".

## Licença das skills de terceiros

`no-ai-design-slop`, `audit-ai-design-slop` e `beautiful-shadows` são cópias sem alteração de
[MengTo/Skills](https://github.com/MengTo/Skills) (commit `93b6c19`), sob licença MIT; o texto
da licença está em [LICENSE-MengTo-Skills](LICENSE-MengTo-Skills). As pastas `demo/` originais
(imagens e páginas de demonstração) não foram incluídas porque as skills não dependem delas.
