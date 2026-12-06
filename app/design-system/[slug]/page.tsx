/**
 * Página de um componente: mostra o exemplo oficial do shadcn com todas as
 * variações, já com os tokens da marca.
 */
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon } from "lucide-react";

import { allItems, findItem } from "../registry";
import { ThemeToggle } from "../theme-toggle";

export function generateStaticParams() {
  return allItems.map((item) => ({ slug: item.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/design-system/[slug]">) {
  const { slug } = await params;
  return { title: `${findItem(slug)?.name ?? "Componente"} · Design System` };
}

export default async function ComponentPage({ params }: PageProps<"/design-system/[slug]">) {
  const { slug } = await params;
  const item = findItem(slug);
  if (!item) notFound();

  const { default: Example } = await item.load();
  const index = allItems.indexOf(item);
  const prev = allItems[index - 1];
  const next = allItems[index + 1];

  return (
    <div className="flex flex-1 flex-col">
      <header className="flex items-center justify-between gap-4 border-b px-6 py-3">
        <div className="flex items-center gap-3">
          <Link
            href="/design-system"
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeftIcon className="size-4" />
            Catálogo
          </Link>
          <span className="text-muted-foreground">/</span>
          <h1 className="font-heading font-semibold">{item.name}</h1>
        </div>
        <div className="flex items-center gap-3 text-sm">
          {prev && (
            <Link href={`/design-system/${prev.slug}`} className="hidden text-muted-foreground hover:text-foreground sm:inline">
              ← {prev.name}
            </Link>
          )}
          {next && (
            <Link href={`/design-system/${next.slug}`} className="hidden text-muted-foreground hover:text-foreground sm:inline">
              {next.name} →
            </Link>
          )}
          <ThemeToggle />
        </div>
      </header>
      {/* contain: layout faz a Sidebar (position: fixed) ficar dentro desta área, abaixo do cabeçalho. */}
      <main className="relative flex-1 [contain:layout]">
        <Example />
      </main>
    </div>
  );
}
