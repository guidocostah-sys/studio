
"use client"

import { useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { useUser, useDoc, useMemoFirebase, useFirestore } from "@/firebase"
import { doc } from "firebase/firestore"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Sparkles, BookOpen, Loader2 } from "lucide-react"
import { AIChatDrawer } from "@/components/ai-assistant"
import { WhatsappButton } from "@/components/whatsapp-button"

interface LessonData {
  id: string
  title: string
  content: string
  moduleId: string
}

export default function LessonPage() {
  const { id } = useParams()
  const { user, isUserLoading } = useUser()
  const firestore = useFirestore()
  const router = useRouter()

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login")
    }
  }, [user, isUserLoading, router])

  const lessonRef = useMemoFirebase(() => {
    if (!firestore || !id) return null
    // Assuming '1' is the moduleId for Mentalidade Digital based on dashboard data
    return doc(firestore, "modules", "1", "lessons", id as string)
  }, [firestore, id])

  const { data: lesson, isLoading: isLessonLoading } = useDoc<LessonData>(lessonRef)

  if (isUserLoading || isLessonLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Loader2 className="w-12 h-12 text-accent animate-spin" />
      </div>
    )
  }

  // Enhanced fallback logic for demonstration
  let displayLesson: LessonData;

  if (lesson) {
    displayLesson = lesson;
  } else if (id === "L1") {
    displayLesson = {
      id: "L1",
      title: "O começo de tudo",
      moduleId: "1",
      content: `
        <h1>O começo de tudo</h1>
        <p className="text-xl leading-relaxed">A maioria das pessoas não falha por falta de oportunidade, mas por falta de consistência. Ganhar dinheiro na internet não é difícil. Difícil é fazer o que precisa ser feito todos os dias.</p>
        
        <div className="mt-8 p-6 rounded-2xl bg-accent/5 border border-accent/10">
          <h2 className="text-accent flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5" />
            Ponto Chave
          </h2>
          <p>O segredo do sucesso no digital não é a técnica secreta, mas a sua capacidade de manter o foco e a execução constante mesmo quando os resultados imediatos não aparecem.</p>
        </div>
      `
    }
  } else if (id === "L2") {
    displayLesson = {
      id: "L2",
      title: "O erro da maioria",
      moduleId: "1",
      content: `
        <h1>O erro da maioria</h1>
        <p className="text-xl leading-relaxed">As pessoas começam animadas, param em poucos dias e desistem antes de ter resultado. Resultado vem depois da repetição.</p>
        
        <div className="mt-8 p-6 rounded-2xl bg-destructive/5 border border-destructive/10">
          <h2 className="text-destructive flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5" />
            Atenção
          </h2>
          <p>A empolgação inicial é passageira. O que constrói impérios digitais é a disciplina de repetir o básico bem feito, mesmo nos dias em que você não está motivado.</p>
        </div>
      `
    }
  } else if (id === "L3") {
    displayLesson = {
      id: "L3",
      title: "Disciplina vence motivação",
      moduleId: "1",
      content: `
        <h1>Disciplina vence motivação</h1>
        <p className="text-xl leading-relaxed">Motivação acaba. Disciplina continua. Se você depender de motivação, você vai parar. Se você criar rotina, você cresce.</p>
        
        <div className="mt-8 p-6 rounded-2xl bg-primary/10 border border-primary/20">
          <h2 className="text-primary flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5" />
            Regra de Ouro
          </h2>
          <p>A motivação é o que te faz começar, mas a disciplina é o que te mantém no caminho. Transforme suas ações em hábitos automáticos para alcançar o topo.</p>
        </div>
      `
    }
  } else {
    displayLesson = {
      id: id as string,
      title: "O que é Mentalidade Digital?",
      moduleId: "1",
      content: `
        <h1>Mentalidade Digital</h1>
        <p>O mundo mudou de forma irrevogável nos últimos 20 anos. O que antes era opcional, hoje é fundamental: o entendimento de como a tecnologia molda nossas interações, nosso trabalho e nossa economia.</p>
        
        <h2>Os Pilares da Mentalidade Digital</h2>
        <p>Não se trata apenas de usar ferramentas, mas de entender a lógica por trás delas. Os principais pilares são:</p>
        <ul>
          <li><strong>Adaptabilidade:</strong> A capacidade de aprender e desaprender rapidamente.</li>
          <li><strong>Orientação a Dados:</strong> Tomar decisões baseadas em evidências, não apenas intuição.</li>
          <li><strong>Colaboração Distribuída:</strong> Trabalhar de forma eficiente com pessoas em qualquer lugar do mundo.</li>
        </ul>
      `
    }
  }

  return (
    <div className="min-h-screen bg-background pb-32">
      <header className="sticky top-0 z-20 border-b border-white/5 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Button 
            variant="ghost" 
            onClick={() => router.push(`/module/${displayLesson.moduleId}`)} 
            className="text-muted-foreground hover:text-white"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">Voltar para o Módulo</span>
            <span className="sm:hidden">Voltar</span>
          </Button>
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-accent" />
            <span className="font-bold text-sm font-headline truncate max-w-[150px] sm:max-w-none">
              {displayLesson.title}
            </span>
          </div>
          <div className="flex items-center gap-2">
             <AIChatDrawer lessonContent={displayLesson.content} />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="animate-in fade-in slide-in-from-bottom-6 duration-700">
          <div className="p-1 px-3 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-wider w-fit mb-6">
            AULA {id === "L1" ? "1" : id === "L2" ? "2" : id === "L3" ? "3" : "4"}
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold font-headline mb-8 leading-tight">
            {displayLesson.title}
          </h1>

          <div 
            className="lesson-content prose prose-invert prose-purple max-w-none text-muted-foreground text-lg"
            dangerouslySetInnerHTML={{ __html: displayLesson.content }}
          />

          <div className="mt-16 pt-12 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left">
              <h3 className="text-xl font-bold font-headline mb-1">Ficou com alguma dúvida?</h3>
              <p className="text-muted-foreground">Fale diretamente com um de nossos instrutores no WhatsApp.</p>
            </div>
            <WhatsappButton />
          </div>
        </div>
      </main>

      <div className="fixed bottom-6 right-6 sm:hidden z-30">
        <AIChatDrawer lessonContent={displayLesson.content} trigger={<Button size="lg" className="rounded-full shadow-2xl h-14 w-14 bg-accent text-accent-foreground"><Sparkles className="w-6 h-6" /></Button>} />
      </div>
    </div>
  )
}
