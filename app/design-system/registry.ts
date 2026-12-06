/**
 * Lista de todos os componentes do catálogo, agrupados por categoria.
 *
 * Cada item aponta para um exemplo em components/examples/. Os exemplos são os
 * oficiais do shadcn (`npx shadcn add @shadcn/<nome>-example`), exceto
 * message-scroller, e em parte message e trace, que foram adaptados para não
 * depender do AI SDK da Vercel.
 *
 * Componente novo: `npx shadcn@latest add <nome> @shadcn/<nome>-example`, mova
 * o exemplo para components/examples/ e acrescente uma linha aqui.
 */
import type { ComponentType } from "react"

type Loader = () => Promise<{ default: ComponentType }>

export type CatalogItem = {
  slug: string
  name: string
  description: string
  load: Loader
}

export type CatalogGroup = { title: string; items: CatalogItem[] }

export const catalog: CatalogGroup[] = [
  {
    title: "Ações",
    items: [
      { slug: "button", name: "Button", description: "Botão em várias variantes e tamanhos.", load: () => import("@/components/examples/button-example") },
      { slug: "button-group", name: "Button Group", description: "Botões agrupados lado a lado.", load: () => import("@/components/examples/button-group-example") },
      { slug: "toggle", name: "Toggle", description: "Botão que liga e desliga.", load: () => import("@/components/examples/toggle-example") },
      { slug: "toggle-group", name: "Toggle Group", description: "Grupo de toggles, com seleção única ou múltipla.", load: () => import("@/components/examples/toggle-group-example") },
    ],
  },
  {
    title: "Formulários",
    items: [
      { slug: "field", name: "Field", description: "Estrutura de campo: rótulo, descrição e erro.", load: () => import("@/components/examples/field-example") },
      { slug: "input", name: "Input", description: "Campo de texto.", load: () => import("@/components/examples/input-example") },
      { slug: "input-group", name: "Input Group", description: "Campo com ícones, textos ou botões acoplados.", load: () => import("@/components/examples/input-group-example") },
      { slug: "input-otp", name: "Input OTP", description: "Código de verificação, um dígito por caixa.", load: () => import("@/components/examples/input-otp-example") },
      { slug: "textarea", name: "Textarea", description: "Campo de texto com várias linhas.", load: () => import("@/components/examples/textarea-example") },
      { slug: "label", name: "Label", description: "Rótulo de campo.", load: () => import("@/components/examples/label-example") },
      { slug: "checkbox", name: "Checkbox", description: "Caixa de seleção.", load: () => import("@/components/examples/checkbox-example") },
      { slug: "radio-group", name: "Radio Group", description: "Escolha de uma opção entre várias.", load: () => import("@/components/examples/radio-group-example") },
      { slug: "switch", name: "Switch", description: "Interruptor liga/desliga.", load: () => import("@/components/examples/switch-example") },
      { slug: "slider", name: "Slider", description: "Controle deslizante de valor.", load: () => import("@/components/examples/slider-example") },
      { slug: "select", name: "Select", description: "Lista de opções em menu.", load: () => import("@/components/examples/select-example") },
      { slug: "native-select", name: "Native Select", description: "Select nativo do navegador, estilizado.", load: () => import("@/components/examples/native-select-example") },
      { slug: "combobox", name: "Combobox", description: "Select com busca.", load: () => import("@/components/examples/combobox-example") },
      { slug: "calendar", name: "Calendar", description: "Calendário para escolher datas.", load: () => import("@/components/examples/calendar-example") },
    ],
  },
  {
    title: "Navegação",
    items: [
      { slug: "breadcrumb", name: "Breadcrumb", description: "Trilha de onde a pessoa está.", load: () => import("@/components/examples/breadcrumb-example") },
      { slug: "navigation-menu", name: "Navigation Menu", description: "Menu de navegação do site.", load: () => import("@/components/examples/navigation-menu-example") },
      { slug: "menubar", name: "Menubar", description: "Barra de menus estilo aplicativo.", load: () => import("@/components/examples/menubar-example") },
      { slug: "tabs", name: "Tabs", description: "Abas.", load: () => import("@/components/examples/tabs-example") },
      { slug: "pagination", name: "Pagination", description: "Paginação.", load: () => import("@/components/examples/pagination-example") },
      { slug: "command", name: "Command", description: "Paleta de comandos com busca.", load: () => import("@/components/examples/command-example") },
      { slug: "sidebar", name: "Sidebar", description: "Barra lateral de aplicativo.", load: () => import("@/components/examples/sidebar-example") },
      { slug: "sidebar-icon", name: "Sidebar (só ícones)", description: "Barra lateral que recolhe para ícones.", load: () => import("@/components/examples/sidebar-icon-example") },
      { slug: "sidebar-inset", name: "Sidebar (inset)", description: "Barra lateral com conteúdo em painel.", load: () => import("@/components/examples/sidebar-inset-example") },
      { slug: "sidebar-floating", name: "Sidebar (flutuante)", description: "Barra lateral solta da borda.", load: () => import("@/components/examples/sidebar-floating-example") },
    ],
  },
  {
    title: "Sobreposições",
    items: [
      { slug: "dialog", name: "Dialog", description: "Janela modal.", load: () => import("@/components/examples/dialog-example") },
      { slug: "alert-dialog", name: "Alert Dialog", description: "Modal de confirmação.", load: () => import("@/components/examples/alert-dialog-example") },
      { slug: "sheet", name: "Sheet", description: "Painel que entra pela lateral.", load: () => import("@/components/examples/sheet-example") },
      { slug: "drawer", name: "Drawer", description: "Gaveta que sobe de baixo (bom no celular).", load: () => import("@/components/examples/drawer-example") },
      { slug: "popover", name: "Popover", description: "Balão com conteúdo ao clicar.", load: () => import("@/components/examples/popover-example") },
      { slug: "hover-card", name: "Hover Card", description: "Prévia ao passar o mouse.", load: () => import("@/components/examples/hover-card-example") },
      { slug: "tooltip", name: "Tooltip", description: "Dica curta ao passar o mouse.", load: () => import("@/components/examples/tooltip-example") },
      { slug: "dropdown-menu", name: "Dropdown Menu", description: "Menu suspenso.", load: () => import("@/components/examples/dropdown-menu-example") },
      { slug: "context-menu", name: "Context Menu", description: "Menu do botão direito.", load: () => import("@/components/examples/context-menu-example") },
    ],
  },
  {
    title: "Feedback e status",
    items: [
      { slug: "alert", name: "Alert", description: "Aviso dentro da página.", load: () => import("@/components/examples/alert-example") },
      { slug: "toast", name: "Toast", description: "Aviso flutuante temporário (Base UI).", load: () => import("@/components/examples/toast-example") },
      { slug: "sonner", name: "Sonner", description: "Aviso flutuante temporário (biblioteca Sonner).", load: () => import("@/components/examples/sonner-example") },
      { slug: "progress", name: "Progress", description: "Barra de progresso.", load: () => import("@/components/examples/progress-example") },
      { slug: "spinner", name: "Spinner", description: "Indicador de carregamento.", load: () => import("@/components/examples/spinner-example") },
      { slug: "skeleton", name: "Skeleton", description: "Esqueleto enquanto o conteúdo carrega.", load: () => import("@/components/examples/skeleton-example") },
      { slug: "empty", name: "Empty", description: "Estado vazio.", load: () => import("@/components/examples/empty-example") },
      { slug: "badge", name: "Badge", description: "Etiqueta curta de status.", load: () => import("@/components/examples/badge-example") },
      { slug: "kbd", name: "Kbd", description: "Tecla ou atalho de teclado.", load: () => import("@/components/examples/kbd-example") },
    ],
  },
  {
    title: "Conteúdo e layout",
    items: [
      { slug: "card", name: "Card", description: "Cartão de conteúdo.", load: () => import("@/components/examples/card-example") },
      { slug: "item", name: "Item", description: "Linha de lista com mídia, texto e ações.", load: () => import("@/components/examples/item-example") },
      { slug: "table", name: "Table", description: "Tabela.", load: () => import("@/components/examples/table-example") },
      { slug: "accordion", name: "Accordion", description: "Seções que abrem e fecham.", load: () => import("@/components/examples/accordion-example") },
      { slug: "collapsible", name: "Collapsible", description: "Bloco que expande e recolhe.", load: () => import("@/components/examples/collapsible-example") },
      { slug: "avatar", name: "Avatar", description: "Foto ou iniciais de uma pessoa.", load: () => import("@/components/examples/avatar-example") },
      { slug: "chart", name: "Chart", description: "Gráficos (Recharts) com as cores da marca.", load: () => import("@/components/examples/chart-example") },
      { slug: "carousel", name: "Carousel", description: "Carrossel.", load: () => import("@/components/examples/carousel-example") },
      { slug: "separator", name: "Separator", description: "Linha divisória.", load: () => import("@/components/examples/separator-example") },
      { slug: "aspect-ratio", name: "Aspect Ratio", description: "Caixa com proporção fixa (ex.: 16:9).", load: () => import("@/components/examples/aspect-ratio-example") },
      { slug: "scroll-area", name: "Scroll Area", description: "Área com rolagem estilizada.", load: () => import("@/components/examples/scroll-area-example") },
      { slug: "resizable", name: "Resizable", description: "Painéis redimensionáveis.", load: () => import("@/components/examples/resizable-example") },
    ],
  },
  {
    title: "Conversa e IA",
    items: [
      { slug: "message", name: "Message", description: "Mensagem de chat.", load: () => import("@/components/examples/message-example") },
      { slug: "message-scroller", name: "Message Scroller", description: "Lista de mensagens com rolagem automática.", load: () => import("@/components/examples/message-scroller-example") },
      { slug: "bubble", name: "Bubble", description: "Balão de fala.", load: () => import("@/components/examples/bubble-example") },
      { slug: "attachment", name: "Attachment", description: "Arquivo anexado.", load: () => import("@/components/examples/attachment-example") },
      { slug: "marker", name: "Marker", description: "Marcador de status dentro da conversa.", load: () => import("@/components/examples/marker-example") },
      { slug: "trace", name: "Trace", description: "Passos de raciocínio e ferramentas de uma IA.", load: () => import("@/components/examples/trace-example") },
      { slug: "questionnaire", name: "Questionnaire", description: "Perguntas passo a passo.", load: () => import("@/components/examples/questionnaire-example") },
      { slug: "code-block", name: "Code Block", description: "Bloco de código com destaque de sintaxe.", load: () => import("@/components/examples/code-block-example") },
    ],
  },
]

export const allItems = catalog.flatMap((group) => group.items)

export function findItem(slug: string) {
  return allItems.find((item) => item.slug === slug)
}
