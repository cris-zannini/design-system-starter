/**
 * Catálogo vivo do design system: os tokens da marca e todos os componentes
 * do shadcn/ui instalados neste starter (lista em ./registry.ts).
 *
 * Regra do template: todo primitivo novo entra via `npx shadcn add`, nunca
 * copiado à mão. Para uma marca nova, reescreva os tokens em app/globals.css
 * (cores, radius, fontes) e troque a logo. Este catálogo continua funcionando
 * sem alteração nenhuma.
 */
import Link from "next/link";

import { catalog, allItems } from "./registry";
import { ThemeToggle } from "./theme-toggle";

const colorTokens = [
  { name: "background", fg: "foreground" },
  { name: "card", fg: "card-foreground" },
  { name: "primary", fg: "primary-foreground" },
  { name: "secondary", fg: "secondary-foreground" },
  { name: "muted", fg: "muted-foreground" },
  { name: "accent", fg: "accent-foreground" },
  { name: "destructive", fg: "background" },
  { name: "border", fg: "foreground" },
] as const;

const chartTokens = ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5"] as const;

const radii = [
  { name: "sm", className: "rounded-sm" },
  { name: "md", className: "rounded-md" },
  { name: "lg", className: "rounded-lg" },
  { name: "xl", className: "rounded-xl" },
  { name: "2xl", className: "rounded-2xl" },
] as const;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-5 border-b pb-12">
      <h2 className="font-heading text-lg font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export default function DesignSystemPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 py-12">
      <header className="flex items-start justify-between gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="font-heading text-2xl font-bold">Design System</h1>
          <p className="text-muted-foreground">
            Tokens da marca e os {allItems.length} componentes do shadcn/ui deste starter.
          </p>
        </div>
        <ThemeToggle />
      </header>

      <Section title="Cores">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {colorTokens.map((token) => (
            <div key={token.name} className="flex flex-col gap-2">
              <div
                className="flex h-16 items-end rounded-lg border p-2 text-xs font-medium"
                style={{ background: `var(--${token.name})`, color: `var(--${token.fg})` }}
              >
                Aa
              </div>
              <code className="text-xs text-muted-foreground">--{token.name}</code>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex h-10 overflow-hidden rounded-lg border">
            {chartTokens.map((token) => (
              <div key={token} className="flex-1" style={{ background: `var(--${token})` }} />
            ))}
          </div>
          <code className="text-xs text-muted-foreground">--chart-1 … --chart-5</code>
        </div>
      </Section>

      <Section title="Tipografia">
        <div className="flex flex-col gap-4">
          <p className="font-heading text-3xl font-semibold tracking-tight">
            Títulos usam --font-heading
          </p>
          <p className="max-w-prose text-base">
            Texto corrido usa --font-sans. Um bom texto de interface é curto, direto e fácil de
            escanear; a fonte precisa funcionar em tamanhos pequenos e em telas de celular.
          </p>
          <p className="font-mono text-sm text-muted-foreground">Código usa --font-mono: npm run dev</p>
        </div>
      </Section>

      <Section title="Arredondamento">
        <div className="flex flex-wrap gap-4">
          {radii.map((radius) => (
            <div key={radius.name} className="flex flex-col items-center gap-2">
              <div className={`size-16 border-2 border-primary bg-primary/10 ${radius.className}`} />
              <code className="text-xs text-muted-foreground">{radius.name}</code>
            </div>
          ))}
        </div>
      </Section>

      {catalog.map((group) => (
        <Section key={group.title} title={group.title}>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/design-system/${item.slug}`}
                  className="flex h-full flex-col gap-1 rounded-lg border p-4 transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  <span className="font-medium">{item.name}</span>
                  <span className="text-sm text-muted-foreground">{item.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ))}
    </div>
  );
}
