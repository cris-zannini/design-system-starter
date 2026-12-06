"use client"

/**
 * Providers globais exigidos pelos componentes: tema claro/escuro
 * (next-themes, aplica a classe .dark no <html>), Tooltip e os dois sistemas
 * de aviso flutuante (Toast do Base UI e Sonner).
 */
import { ThemeProvider } from "next-themes"

import { Toaster as SonnerToaster } from "@/components/ui/sonner"
import { Toaster } from "@/components/ui/toast"
import { TooltipProvider } from "@/components/ui/tooltip"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <TooltipProvider>
        <Toaster>{children}</Toaster>
        <SonnerToaster />
      </TooltipProvider>
    </ThemeProvider>
  )
}
