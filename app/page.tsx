import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">Design System Starter</h1>
      <p className="max-w-md text-muted-foreground">
        Base neutra em shadcn/ui — clone este repo pra cada marca/produto novo e reestilize
        editando <code className="rounded bg-muted px-1.5 py-0.5 text-sm">app/globals.css</code>.
      </p>
      <Link href="/design-system" className={cn(buttonVariants())}>
        Ver catálogo de componentes →
      </Link>
    </div>
  );
}
