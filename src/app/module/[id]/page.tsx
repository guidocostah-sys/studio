"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { auth, db } from "@/lib/firebase"
import { onAuthStateChanged } from "firebase/auth"
import { collection, query, where, orderBy, getDocs, doc, getDoc } from "firebase/firestore"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, PlayCircle, Clock, ArrowRight } from "lucide-react"

interface Lesson {
  id: string
  titulo: string
  duracao: string
  ordem: number
}

export default function ModulePage() {
  const { id } = useParams()
  const [lessons, setLessons] = useState<Lesson[]>([])
  const [moduleName, setModuleName] = useState("")
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.push("/login")
      } else {
        await fetchModuleData()
      }
    })
    return () => unsubscribe()
  }, [id, router])

  const fetchModuleData = async () => {
    try {
      // Fetch module name
      const moduleDoc = await getDoc(doc(db, "modulos", id as string))
      if (moduleDoc.exists()) {
        setModuleName(moduleDoc.data().nome)
      } else {
        setModuleName("Módulo Especial")
      }

      // Fetch lessons
      const q = query(collection(db, "aulas"), where("modulo", "==", id), orderBy("ordem"))
      const querySnapshot = await getDocs(q)
      const less: Lesson[] = []
      querySnapshot.forEach((doc) => {
        less.push({ id: doc.id, ...doc.data() } as Lesson)
      })

      // Dummy data if empty
      if (less.length === 0) {
        setLessons([
          { id: "L1", titulo: "O que é Mentalidade Digital?", duracao: "12 min", ordem: 1 },
          { id: "L2", titulo: "Quebrando Paradigmas do Passado", duracao: "15 min", ordem: 2 },
          { id: "L3", titulo: "A Economia da Atenção", duracao: "20 min", ordem: 3 },
          { id: "L4", titulo: "Construindo Hábitos de Sucesso", duracao: "18 min", ordem: 4 },
        ])
      } else {
        setLessons(less)
      }
    } catch (error) {
      console.error("Error fetching module data:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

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
              <span className="text-sm font-medium">{lessons.length} aulas disponíveis</span>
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
          
          {lessons.map((lesson, index) => (
            <Card 
              key={lesson.id} 
              className="group border-white/5 glass-card cursor-pointer hover:border-accent/40 transition-all duration-300 animate-in fade-in slide-in-from-right-4"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => router.push(`/lesson/${lesson.id}`)}
            >
              <CardContent className="p-0">
                <div className="flex items-center p-5">
                  <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center mr-5 group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300">
                    <span className="text-lg font-bold">{lesson.ordem}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg group-hover:text-accent transition-colors">{lesson.titulo}</h3>
                    <div className="flex items-center gap-4 mt-1">
                      <div className="flex items-center text-xs text-muted-foreground">
                        <PlayCircle className="w-3 h-3 mr-1" />
                        Vídeo Aula
                      </div>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Clock className="w-3 h-3 mr-1" />
                        {lesson.duracao}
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
