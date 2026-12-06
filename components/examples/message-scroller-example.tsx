"use client"

/**
 * Exemplo próprio do starter. O exemplo oficial do shadcn depende do AI SDK
 * da Vercel e de arquivos internos do site deles; este usa uma conversa fixa
 * e uma resposta simulada, com o mesmo layout.
 */
import * as React from "react"

import {
  Example,
  ExampleWrapper,
} from "@/components/examples/example"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import {
  Marker,
  MarkerContent,
  MarkerIcon,
} from "@/components/ui/marker"
import { Message, MessageContent } from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import { Spinner } from "@/components/ui/spinner"
import { ArrowUpIcon } from "lucide-react"

type ChatMessage = { id: string; role: "user" | "assistant"; text: string }

const INITIAL: ChatMessage[] = [
  { id: "1", role: "user", text: "Oi! Pode me ajudar a escolher a cor primária da marca?" },
  {
    id: "2",
    role: "assistant",
    text: "Claro. Me conta a personalidade da marca em duas ou três palavras e se já existe uma logo.",
  },
  { id: "3", role: "user", text: "Sóbria e institucional. A logo é azul-marinho." },
  {
    id: "4",
    role: "assistant",
    text: "Então vale partir do próprio azul da logo como primário e manter os neutros quase sem cor. Assim o azul aparece só onde importa: botões, links e foco.",
  },
]

const SCRIPT = [
  "E o modo escuro?",
  "No escuro, use o mesmo azul com mais luminosidade, senão ele some no fundo. Confira o contraste do texto sobre o botão nos dois modos.",
  "E as fontes?",
  "Uma sem serifa bem legível para o texto. Se quiser um toque institucional, uma serifada só nos títulos.",
]

export default function MessageScrollerExample() {
  return (
    <ExampleWrapper>
      <MessageScrollerDemo />
    </ExampleWrapper>
  )
}

function MessageScrollerDemo() {
  const [messages, setMessages] = React.useState(INITIAL)
  const [step, setStep] = React.useState(0)
  const [thinking, setThinking] = React.useState(false)
  const nextMessage = SCRIPT[step]

  function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (thinking) return
    if (!nextMessage) {
      setMessages(INITIAL)
      setStep(0)
      return
    }
    const reply = SCRIPT[step + 1]
    setMessages((m) => [...m, { id: `u${step}`, role: "user", text: nextMessage }])
    setThinking(true)
    setTimeout(() => {
      setMessages((m) => [...m, { id: `a${step}`, role: "assistant", text: reply }])
      setThinking(false)
      setStep((s) => s + 2)
    }, 900)
  }

  return (
    <Example title="Chat" containerClassName="self-start">
      <Card className="h-140">
        <CardHeader>
          <CardTitle>Como posso ajudar?</CardTitle>
          <CardDescription>
            {thinking ? "Respondendo..." : "Envie a próxima mensagem"}
          </CardDescription>
        </CardHeader>
        <CardContent className="min-h-0 flex-1 overflow-hidden p-0">
          <MessageScrollerProvider>
            <MessageScroller>
              <MessageScrollerViewport>
                <MessageScrollerContent className="p-(--card-spacing)">
                  {messages.map((message) => (
                    <MessageScrollerItem
                      key={message.id}
                      messageId={message.id}
                      scrollAnchor={message.role === "user"}
                    >
                      <Message align={message.role === "user" ? "end" : "start"}>
                        <MessageContent>
                          <Bubble variant={message.role === "user" ? "default" : "muted"}>
                            <BubbleContent className="whitespace-pre-wrap">
                              {message.text}
                            </BubbleContent>
                          </Bubble>
                        </MessageContent>
                      </Message>
                    </MessageScrollerItem>
                  ))}
                  {thinking ? (
                    <MessageScrollerItem scrollAnchor={false}>
                      <Marker role="status">
                        <MarkerIcon>
                          <Spinner />
                        </MarkerIcon>
                        <MarkerContent>Pensando...</MarkerContent>
                      </Marker>
                    </MessageScrollerItem>
                  ) : null}
                </MessageScrollerContent>
              </MessageScrollerViewport>
              <MessageScrollerButton />
            </MessageScroller>
          </MessageScrollerProvider>
        </CardContent>
        <CardFooter>
          <form onSubmit={handleFormSubmit} className="w-full">
            <InputGroup>
              <InputGroupTextarea
                placeholder="Recomeçar a conversa"
                className="h-10 min-h-10 overflow-y-auto"
                value={thinking ? "" : (nextMessage ?? "")}
                readOnly
              />
              <InputGroupAddon align="block-end" className="p-2">
                <InputGroupButton
                  variant="default"
                  size="icon-sm"
                  type="submit"
                  className="ml-auto"
                  disabled={thinking}
                  aria-label={nextMessage ? "Enviar" : "Recomeçar"}
                >
                  <ArrowUpIcon />
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </form>
        </CardFooter>
      </Card>
    </Example>
  )
}
