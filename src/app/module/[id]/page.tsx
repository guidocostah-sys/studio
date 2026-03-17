
"use client"

import { useRouter, useParams } from "next/navigation"
import { useUser, useDoc, useCollection, useMemoFirebase, useFirestore } from "@/firebase"
import { collection, query, orderBy, doc } from "firebase/firestore"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, CirclePlay, Clock, ArrowRight, Loader2 } from "lucide-react"
import { useEffect } from "react"

interface Lesson {
  id: string
  title: string
  duration: string
  order: number
}

interface Module {
  id: string
  name: string
}

export default function ModulePage() {
  const { id } = useParams()
  const { user, isUserLoading } = useUser()
  const firestore = useFirestore()
  const router = useRouter()

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login")
    }
  }, [user, isUserLoading, router])

  const moduleRef = useMemoFirebase(() => {
    if (!firestore || !id || !user) return null
    return doc(firestore, "modules", id as string)
  }, [firestore, id, user])

  const { data: moduleData, isLoading: isModuleLoading } = useDoc<Module>(moduleRef)

  const lessonsQuery = useMemoFirebase(() => {
    if (!firestore || !id || !user) return null
    return query(collection(firestore, "modules", id as string, "lessons"), orderBy("order"))
  }, [firestore, id, user])

  const { data: lessons, isLoading: isLessonsLoading } = useCollection<Lesson>(lessonsQuery)

  if (isUserLoading || (user && (isModuleLoading || isLessonsLoading))) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Loader2 className="w-12 h-12 text-accent animate-spin" />
      </div>
    )
  }

  if (!user) return null

  const moduleName = moduleData?.name || (
    id === "1" ? "Mentalidade Digital" : 
    id === "2" ? "Vídeos Virais" : 
    id === "3" ? "Como Ganhar Dinheiro" : 
    id === "4" ? "Vendas no Direct" :
    id === "5" ? "Execução" :
    "Módulo Especial"
  )
  
  const displayLessons = lessons && lessons.length > 0 ? lessons : (
    id === "1" ? [
      { id: "L1", title: "O começo de tudo", duration: "10 min", order: 1 },
      { id: "L2", title: "O erro da maioria", duration: "12 min", order: 2 },
      { id: "L3", title: "Disciplina vence motivação", duration: "15 min", order: 3 },
    ] : id === "2" ? [
      { id: "V1", title: "O segredo dos vídeos virais", duration: "12 min", order: 1 },
      { id: "V2", title: "Estrutura do vídeo", duration: "15 min", order: 2 },
      { id: "V3", title: "Frequência", duration: "10 min", order: 3 },
    ] : id === "3" ? [
      { id: "M1", title: "Como funciona", duration: "10 min", order: 1 },
      { id: "M2", title: "Seu produto", duration: "15 min", order: 2 },
      { id: "M3", title: "Primeira venda", duration: "12 min", order: 3 },
    ] : id === "4" ? [
      { id: "D1", title: "Como iniciar conversa", duration: "15 min", order: 1 },
      { id: "D2", title: "Não venda direto", duration: "18 min", order: 2 },
      { id: "D3", title: "Fechamento", duration: "20 min", order: 3 },
    ] : [
      { id: "E1", title: "Plano diário", duration: "15 min", order: 1 },
      { id: "E2", title: "Consistência", duration: "20 min", order: 2 },
      { id: "E3", title: "Resultado", duration: "12 min", order: 3 },
      { id: "E4", title: "Suporte", duration: "5 min", order: 4 },
    ]
  )

  return (
    <div className="min-h-screen bg-background pb-12">
      <header className="border-b border-white/5 py-8 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 to-background">
        <div className="container mx-auto px-4">
          <Button 
            variant="ghost" 
            onClick={() => router.push("/dashboard")} 
            className="mb-6 -ml-3 text-muted-foreground hover:text-white"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Voltar para Módulos
          </Button>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="text-accent text-sm font-bold uppercase tracking-widest mb-2">CURSO ATIVO</p>
              <h1 className="text-4xl font-bold font-headline">{moduleName}</h1>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground bg-secondary/30 px-4 py-2 rounded-full border border-white/5">
              <span className="text-sm font-medium">{displayLessons.length} aulas disponíveis</span>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-4">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <div className="w-1.5 h-6 bg-accent rounded-full" />
            Conteúdo Programático
          </h2>
          
          {displayLessons.map((lesson, index) => (
            <Card 
              key={lesson.id} 
              className="group border-white/5 glass-card cursor-pointer hover:border-accent/40 transition-all duration-300 animate-in fade-in slide-in-from-right-4"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => router.push(`/lesson/${lesson.id}`)}
            >
              <CardContent className="p-0">
                <div className="flex items-center p-5">
                  <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center mr-5 group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300">
                    <span className="text-lg font-bold">{lesson.order}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg group-hover:text-accent transition-colors">{lesson.title}</h3>
                    <div className="flex items-center gap-4 mt-1">
                      <div className="flex items-center text-xs text-muted-foreground">
                        <CirclePlay className="w-3 h-3 mr-1" />
                        Vídeo Aula
                      </div>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Clock className="w-3 h-3 mr-1" />
                        {lesson.duration}
                      </div>
                    </div>
                  </div>
                  <div className="hidden sm:flex items-center gap-2 text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm font-bold uppercase tracking-wider">Assistir</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
