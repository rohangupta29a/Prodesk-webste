"use client"

import * as React from "react"
import { MessageSquare, X, Send, Loader2, Bot } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { contactAssistantChatbot } from "@/ai/flows/contact-assistant-chatbot"
import { cn } from "@/lib/utils"

export function Chatbot() {
  const [isOpen, setIsOpen] = React.useState(false)
  const [messages, setMessages] = React.useState<{ role: "user" | "bot", text: string }[]>([
    { role: "bot", text: "Hi! I'm the Prodesk IT assistant. How can I help you today?" }
  ])
  const [input, setInput] = React.useState("")
  const [isLoading, setIsLoading] = React.useState(false)
  const scrollRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMsg = input.trim()
    setInput("")
    setMessages(prev => [...prev, { role: "user", text: userMsg }])
    setIsLoading(true)

    try {
      const response = await contactAssistantChatbot({ question: userMsg })
      setMessages(prev => [...prev, { role: "bot", text: response.answer }])
    } catch (error) {
      setMessages(prev => [...prev, { role: "bot", text: "Sorry, I'm having trouble connecting right now. Please try again later." }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <Card className="w-80 md:w-96 shadow-2xl border-primary/20 flex flex-col h-[500px] animate-in slide-in-from-bottom-5">
          <CardHeader className="bg-primary text-white p-4 flex flex-row items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              <CardTitle className="text-base font-headline">Contact Assistant</CardTitle>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="text-white hover:bg-white/20 h-8 w-8">
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
            {messages.map((m, i) => (
              <div
                key={i}
                className={cn(
                  "max-w-[85%] p-3 rounded-2xl text-sm",
                  m.role === "user"
                    ? "bg-primary text-white ml-auto rounded-tr-none"
                    : "bg-muted text-foreground mr-auto rounded-tl-none"
                )}
              >
                {m.text}
              </div>
            ))}
            {isLoading && (
              <div className="bg-muted p-3 rounded-2xl text-sm mr-auto rounded-tl-none animate-pulse flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" /> Thinking...
              </div>
            )}
          </CardContent>
          <CardFooter className="p-4 border-t">
            <form
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="flex w-full items-center gap-2"
            >
              <Input
                placeholder="Ask about our services..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 rounded-full focus-visible:ring-primary"
              />
              <Button type="submit" size="icon" className="rounded-full shrink-0" disabled={isLoading}>
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </CardFooter>
        </Card>
      ) : (
        <Button
          onClick={() => setIsOpen(true)}
          className="h-14 w-14 rounded-full shadow-xl bg-primary hover:bg-primary/90 text-white animate-bounce"
        >
          <MessageSquare className="h-6 w-6" />
        </Button>
      )}
    </div>
  )
}
