"use client"

import { useState } from "react"
import { aiLessonAssistant } from "@/ai/flows/ai-lesson-assistant-flow"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Textarea } from "@/components/ui/textarea"
import { Sparkles, Send, Bot, User, Loader2 } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"

interface AIChatDrawerProps {
  lessonContent: string
  trigger?: React.ReactNode
}

export function AIChatDrawer({ lessonContent, trigger }: AIChatDrawerProps) {
  const [question, setQuestion] = useState("")
  const [loading, setLoading] = useState(false)
  const [chatHistory, setChatHistory] = useState<{ role: 'ai' | 'user', content: string }[]>([])

  const handleAskAI = async () => {
    if (!question.trim()) return
    
    const currentQuestion = question
    setQuestion("")
    setLoading(true)
    
    // Optimistic user message
    setChatHistory(prev => [...prev, { role: 'user', content: currentQuestion }])
    
    try {
      const result = await aiLessonAssistant({
        lessonContent,
        question: currentQuestion
      })
      
      setChatHistory(prev => [...prev, { role: 'ai', content: result.response }])
    } catch (error) {
      setChatHistory(prev => [...prev, { role: 'ai', content: "Desculpe, ocorreu um erro ao processar sua pergunta. Tente novamente." }])
    } finally {
      setLoading(false)
    }
  }

  const handleSummary = async () => {
    setLoading(true)
    try {
      const result = await aiLessonAssistant({
        lessonContent
      })
      setChatHistory(prev => [...prev, { role: 'ai', content: `**Resumo da Aula:**\n\n${result.response}` }])
    } catch (error) {
      setChatHistory(prev => [...prev, { role: 'ai', content: "Erro ao gerar resumo." }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        {trigger || (
          <Button variant="outline" className="border-accent/30 bg-accent/5 hover:bg-accent/10 text-accent font-bold">
            <Sparkles className="w-4 h-4 mr-2" />
            Assistente AI
          </Button>
        )}
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md border-l-white/10 glass-card p-0 flex flex-col">
        <SheetHeader className="p-6 border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-accent/20 text-accent">
              <Sparkles className="w-5 h-5" />
            </div>
            <SheetTitle className="font-headline">Assistente de Aula AI</SheetTitle>
          </div>
          <SheetDescription>
            Tire dúvidas ou peça um resumo desta aula instantaneamente.
          </SheetDescription>
        </SheetHeader>

        <ScrollArea className="flex-1 p-6">
          <div className="space-y-6">
            {chatHistory.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4 text-muted-foreground">
                  <Bot className="w-8 h-8" />
                </div>
                <p className="text-muted-foreground mb-4">Olá! Eu li esta aula e posso te ajudar a entender melhor o conteúdo.</p>
                <Button variant="secondary" size="sm" onClick={handleSummary} disabled={loading}>
                  Gerar Resumo da Aula
                </Button>
              </div>
            )}
            
            {chatHistory.map((chat, idx) => (
              <div key={idx} className={`flex gap-3 ${chat.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${chat.role === 'ai' ? 'bg-primary text-accent' : 'bg-accent text-accent-foreground'}`}>
                  {chat.role === 'ai' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed ${chat.role === 'ai' ? 'bg-secondary/50 text-foreground' : 'bg-accent/20 text-accent-foreground border border-accent/20'}`}>
                  {chat.content.split('\n').map((line, i) => <p key={i} className="mb-1">{line}</p>)}
                </div>
              </div>
            ))}
            
            {loading && (
              <div className="flex gap-3 animate-pulse">
                <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                  <Loader2 className="w-4 h-4 animate-spin" />
                </div>
                <div className="p-4 rounded-2xl bg-secondary/50 text-sm w-32 h-10"></div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="p-6 border-t border-white/5 bg-card">
          <div className="relative">
            <Textarea 
              placeholder="Qual sua dúvida sobre esta aula?" 
              className="bg-background border-white/10 resize-none pr-12 min-h-[60px]"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleAskAI()
                }
              }}
            />
            <Button 
              size="icon" 
              className="absolute right-2 bottom-2 bg-accent text-accent-foreground"
              onClick={handleAskAI}
              disabled={loading || !question.trim()}
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
