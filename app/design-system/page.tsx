/**
 * Catálogo vivo dos primitivos do shadcn/ui instalados neste starter.
 *
 * Regra do template: todo primitivo novo entra via `npx shadcn add`, nunca
 * copiado à mão. Composição própria (ex.: um card de produto) é permitida,
 * desde que montada a partir destes primitivos — nunca duplicando o que o
 * shadcn já oferece.
 *
 * Para uma marca nova: clone este repo, reescreva os tokens em
 * app/globals.css (cor primária, radius, fontes) e troque a logo. Este
 * catálogo continua funcionando sem alteração nenhuma.
 */
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4 border-border border-b pb-10">
      <h2 className="text-lg font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export default function DesignSystemPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-10 px-6 py-12">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold">Design System</h1>
        <p className="text-muted-foreground">
          Primitivos do shadcn/ui, na paleta neutra deste starter.
        </p>
      </div>

      <Section title="Button">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </div>
      </Section>

      <Section title="Badge">
        <div className="flex flex-wrap items-center gap-3">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </div>
      </Section>

      <Section title="Card">
        <Card className="max-w-sm">
          <CardHeader>
            <CardTitle>Título do card</CardTitle>
            <CardDescription>Descrição curta de apoio.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Conteúdo do card vai aqui.</p>
          </CardContent>
        </Card>
      </Section>

      <Section title="Form fields">
        <div className="flex max-w-sm flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="ds-input">Input</Label>
            <Input id="ds-input" placeholder="Placeholder" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="ds-textarea">Textarea</Label>
            <Textarea id="ds-textarea" placeholder="Placeholder" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="ds-select">Select</Label>
            <Select>
              <SelectTrigger id="ds-select" className="w-full">
                <SelectValue placeholder="Escolha uma opção" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="a">Opção A</SelectItem>
                <SelectItem value="b">Opção B</SelectItem>
                <SelectItem value="c">Opção C</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Section>

      <Section title="Separator">
        <div className="max-w-sm">
          <p className="text-sm">Acima</p>
          <Separator className="my-3" />
          <p className="text-sm">Abaixo</p>
        </div>
      </Section>
    </div>
  );
}
