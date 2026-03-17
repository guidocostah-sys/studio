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
    // Assuming '1' is the moduleId for Mentalidade based on dashboard data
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
        <p>A maioria das pessoas não falha por falta de talento, mas por desistir cedo demais. A jornada da mentalidade digital começa com a compreensão de que o fracasso é apenas um feedback essencial para o crescimento.</p>
        
        <h2>A Mentalidade do Aprendiz</h2>
        <p>No ambiente digital, tudo se move na velocidade da luz. Para acompanhar, você precisa abandonar o medo de estar errado e abraçar a curiosidade. O "começo de tudo" não é uma ferramenta técnica, é a sua disposição interna de se reinventar todos os dias.</p>
        
        <blockquote>"Sua mentalidade dita seu limite. No digital, o único limite é aquele que você impõe à sua própria capacidade de aprender."</blockquote>

        <p>Nesta lição, focaremos em como limpar os ruídos mentais do passado para que você possa enxergar as oportunidades claras que o ecossistema moderno oferece.</p>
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
            AULA EM DESTAQUE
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
