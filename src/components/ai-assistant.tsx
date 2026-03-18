"use client"

import { useState, useRef, useEffect } from "react"
import { aiLessonAssistant } from "@/ai/flows/ai-lesson-assistant-flow"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Textarea } from "@/components/ui/textarea"
import { Sparkles, Send, Bot, User, Loader2, Trash2 } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"

interface AIChatDrawerProps {
  lessonContent: string
  trigger?: React.ReactNode
}

interface ChatMessage {
  role: 'ai' | 'user'
  content: string
}

export function AIChatDrawer({ lessonContent, trigger }: AIChatDrawerProps) {
  const [question, setQuestion] = useState("")
  const [loading, setLoading] = useState(false)
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([])
  const scrollRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom when history changes
  useEffect(() => {
    if (scrollRef.current) {
      const scrollContainer = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]')
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight
      }
    }
  }, [chatHistory, loading])

  const handleAskAI = async () => {
    if (!question.trim() || loading) return
    
    const userMessage = question.trim()
    setQuestion("")
    setLoading(true)
    
    // Optimistic UI update
    const newHistory: ChatMessage[] = [...chatHistory, { role: 'user', content: userMessage }]
    setChatHistory(newHistory)
    
    try {
      // Map history roles to what Genkit/Gemini expects (user/model)
      const mappedHistory = chatHistory.map(msg => ({
        role: msg.role === 'ai' ? 'model' as const : 'user' as const,
        content: msg.content
      }))

      const result = await aiLessonAssistant({
        lessonContent,
        question: userMessage,
        history: mappedHistory
      })
      
      setChatHistory(prev => [...prev, { role: 'ai', content: result.response }])
    } catch (error) {
      setChatHistory(prev => [...prev, { role: 'ai', content: "Desculpe, tive um problema técnico. Pode repetir a pergunta?" }])
    } finally {
      setLoading(false)
    }
  }

  const handleSummary = async () => {
    if (loading) return
    setLoading(true)
    try {
      const result = await aiLessonAssistant({
        lessonContent,
        question: "Pode me dar um resumo bem detalhado e motivador desta aula em tópicos?",
        history: []
      })
      setChatHistory(prev => [...prev, { role: 'ai', content: result.response }])
    } catch (error) {
      setChatHistory(prev => [...prev, { role: 'ai', content: "Erro ao gerar resumo. Tente novamente." }])
    } finally {
      setLoading(false)
    }
  }

  const clearChat = () => {
    setChatHistory([])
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
        <SheetHeader className="p-6 border-b border-white/5 flex flex-row items-center justify-between space-y-0">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-accent/20 text-accent">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <SheetTitle className="font-headline text-left">Tutor Digital AI</SheetTitle>
              <SheetDescription className="text-left">Contexto: {lessonContent.slice(0, 20)}...</SheetDescription>
            </div>
          </div>
          {chatHistory.length > 0 && (
            <Button variant="ghost" size="icon" onClick={clearChat} className="text-muted-foreground hover:text-destructive">
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </SheetHeader>

        <ScrollArea className="flex-1 p-6" ref={scrollRef}>
          <div className="space-y-6 pb-4">
            {chatHistory.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-center animate-in fade-in duration-500">
                <div className="w-20 h-20 rounded-3xl bg-brand-gradient flex items-center justify-center mb-6 shadow-xl shadow-primary/20 rotate-3">
                  <Bot className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold font-headline mb-2">Como posso ajudar hoje?</h3>
                <p className="text-muted-foreground mb-8 max-w-[250px]">Eu li esta aula inteira e estou pronto para tirar suas dúvidas ou te dar um resumo.</p>
                <div className="grid grid-cols-1 gap-3 w-full">
                  <Button variant="secondary" className="justify-start h-auto py-3 px-4 text-left border border-white/5 hover:border-accent/30" onClick={handleSummary} disabled={loading}>
                    <Sparkles className="w-4 h-4 mr-3 text-accent" />
                    <div>
                      <div className="font-bold text-sm">Resumir Aula</div>
                      <div className="text-xs text-muted-foreground">Pegue os pontos principais agora.</div>
                    </div>
                  </Button>
                  <Button variant="outline" className="justify-start h-auto py-3 px-4 text-left border-white/5" onClick={() => { setQuestion("Como aplico isso na minha primeira venda?"); }} disabled={loading}>
                    <Bot className="w-4 h-4 mr-3 text-primary" />
                    <div>
                      <div className="font-bold text-sm">Dica de Venda</div>
                      <div className="text-xs text-muted-foreground">Como usar isso na prática?</div>
                    </div>
                  </Button>
                </div>
              </div>
            )}
            
            {chatHistory.map((chat, idx) => (
              <div key={idx} className={`flex gap-3 animate-in slide-in-from-bottom-2 duration-300 ${chat.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-lg ${chat.role === 'ai' ? 'bg-brand-gradient' : 'bg-secondary'}`}>
                  {chat.role === 'ai' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed max-w-[85%] ${chat.role === 'ai' ? 'bg-secondary/40 text-foreground border border-white/5' : 'bg-accent/10 text-accent-foreground border border-accent/20'}`}>
                  {chat.content.split('\n').map((line, i) => (
                    <p key={i} className={line.trim() === '' ? 'h-2' : 'mb-1'}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
            
            {loading && (
              <div className="flex gap-3 animate-pulse">
                <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                  <Loader2 className="w-4 h-4 animate-spin text-accent" />
                </div>
                <div className="p-4 rounded-2xl bg-secondary/30 text-sm w-32 h-10 border border-white/5"></div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="p-6 border-t border-white/5 bg-card/50 backdrop-blur-md">
          <div className="relative flex items-end gap-2">
            <Textarea 
              placeholder="Pergunte qualquer coisa..." 
              className="bg-background/50 border-white/10 resize-none pr-12 min-h-[60px] max-h-[150px] rounded-2xl focus:ring-accent"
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
              className={`rounded-xl shadow-lg transition-all ${question.trim() ? 'bg-brand-gradient hover:scale-105' : 'bg-secondary text-muted-foreground'}`}
              onClick={handleAskAI}
              disabled={loading || !question.trim()}
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-[10px] text-center text-muted-foreground mt-3 uppercase tracking-widest font-bold opacity-50">
            Powered by Mentalidade Digital AI
          </p>
        </div>
      </SheetContent>
    </Sheet>
  )
}
