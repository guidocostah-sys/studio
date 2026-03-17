"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { auth, db } from "@/lib/firebase"
import { onAuthStateChanged } from "firebase/auth"
import { doc, getDoc } from "firebase/firestore"
import { Button } from "@/components/ui/button"
import { ChevronLeft, MessageCircle, Sparkles, BookOpen } from "lucide-react"
import { AIChatDrawer } from "@/components/ai-assistant"
import { WhatsappButton } from "@/components/whatsapp-button"

interface LessonData {
  id: string
  titulo: string
  conteudo: string
  modulo: string
}

export default function LessonPage() {
  const { id } = useParams()
  const [lesson, setLesson] = useState<LessonData | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.push("/login")
      } else {
        await fetchLesson()
      }
    })
    return () => unsubscribe()
  }, [id, router])

  const fetchLesson = async () => {
    try {
      const lessonDoc = await getDoc(doc(db, "aulas", id as string))
      if (lessonDoc.exists()) {
        setLesson({ id: lessonDoc.id, ...lessonDoc.data() } as LessonData)
      } else {
        // Dummy lesson for demo
        setLesson({
          id: id as string,
          titulo: "O que é Mentalidade Digital?",
          modulo: "1",
          conteudo: `
            <h1>Mentalidade Digital</h1>
            <p>O mundo mudou de forma irrevogável nos últimos 20 anos. O que antes era opcional, hoje é fundamental: o entendimento de como a tecnologia molda nossas interações, nosso trabalho e nossa economia.</p>
            
            <h2>Os Pilares da Mentalidade Digital</h2>
            <p>Não se trata apenas de usar ferramentas, mas de entender a lógica por trás delas. Os principais pilares são:</p>
            <ul>
              <li><strong>Adaptabilidade:</strong> A capacidade de aprender e desaprender rapidamente.</li>
              <li><strong>Orientação a Dados:</strong> Tomar decisões baseadas em evidências, não apenas intuição.</li>
              <li><strong>Colaboração Distribuída:</strong> Trabalhar de forma eficiente com pessoas em qualquer lugar do mundo.</li>
              <li><strong>Escalabilidade:</strong> Criar soluções que possam crescer sem um aumento proporcional de custos.</li>
            </ul>

            <h2>Por que isso importa agora?</h2>
            <p>Estamos vivendo a transição da economia física para a digital. Aqueles que não desenvolverem essa mentalidade ficarão presos a modelos de negócios e carreiras obsoletos. O mindset digital permite enxergar oportunidades onde outros veem apenas barreiras tecnológicas.</p>
            
            <p>Nesta lição, vamos explorar como você pode começar a reprogramar seu cérebro para essa nova realidade, focando na agilidade e na inovação constante.</p>
          `
        })
      }
    } catch (error) {
      console.error("Error fetching lesson:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading || !lesson) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-32">
      <header className="sticky top-0 z-20 border-b border-white/5 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Button 
            variant="ghost" 
            onClick={() => router.push(`/module/${lesson.modulo}`)} 
            className="text-muted-foreground hover:text-white"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">Voltar para o Módulo</span>
            <span className="sm:hidden">Voltar</span>
          </Button>
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-accent" />
            <span className="font-bold text-sm font-headline truncate max-w-[150px] sm:max-w-none">
              {lesson.titulo}
            </span>
          </div>
          <div className="flex items-center gap-2">
             <AIChatDrawer lessonContent={lesson.conteudo} />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="animate-in fade-in slide-in-from-bottom-6 duration-700">
          <div className="p-1 px-3 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-wider w-fit mb-6">
            AULA EM DESTAQUE
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold font-headline mb-8 leading-tight">
            {lesson.titulo}
          </h1>

          <div 
            className="lesson-content prose prose-invert prose-purple max-w-none text-muted-foreground text-lg"
            dangerouslySetInnerHTML={{ __html: lesson.conteudo }}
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

      {/* Persistent AI Assistant floating button for mobile */}
      <div className="fixed bottom-6 right-6 sm:hidden z-30">
        <AIChatDrawer lessonContent={lesson.conteudo} trigger={<Button size="lg" className="rounded-full shadow-2xl h-14 w-14 bg-accent text-accent-foreground"><Sparkles className="w-6 h-6" /></Button>} />
      </div>
    </div>
  )
}
