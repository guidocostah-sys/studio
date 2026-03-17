"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { auth, db } from "@/lib/firebase"
import { onAuthStateChanged, signOut } from "firebase/auth"
import { collection, query, orderBy, getDocs } from "firebase/firestore"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LogOut, BookOpen, ChevronRight, User } from "lucide-react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

interface Module {
  id: string
  nome: string
  descricao: string
  ordem: number
}

export default function Dashboard() {
  const [modules, setModules] = useState<Module[]>([])
  const [loading, setLoading] = useState(true)
  const [userName, setUserName] = useState("")
  const router = useRouter()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.push("/login")
      } else {
        setUserName(user.email?.split("@")[0] || "Estudante")
        await fetchModules()
      }
    })
    return () => unsubscribe()
  }, [router])

  const fetchModules = async () => {
    try {
      const q = query(collection(db, "modulos"), orderBy("ordem"))
      const querySnapshot = await getDocs(q)
      const mods: Module[] = []
      querySnapshot.forEach((doc) => {
        mods.push({ id: doc.id, ...doc.data() } as Module)
      })
      
      // If Firestore is empty, we'll show dummy data for demo purposes
      if (mods.length === 0) {
        setModules([
          { id: "1", nome: "Mentalidade de Sucesso", descricao: "Fundamentos para uma carreira digital de impacto.", ordem: 1 },
          { id: "2", nome: "Estratégias Digitais", descricao: "Como navegar no ecossistema moderno.", ordem: 2 },
          { id: "3", nome: "Foco e Produtividade", descricao: "Maximizando seus resultados diários.", ordem: 3 },
        ])
      } else {
        setModules(mods)
      }
    } catch (error) {
      console.error("Error fetching modules:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    await signOut(auth)
    router.push("/login")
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
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-white/5 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-accent" />
            </div>
            <span className="font-bold text-lg font-headline">Mindset Course</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/50 border border-white/5">
              <User className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium capitalize">{userName}</span>
            </div>
            <Button variant="ghost" size="icon" onClick={handleLogout} className="text-muted-foreground hover:text-destructive">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-4 py-12">
        <div className="mb-10 animate-in fade-in slide-in-from-left-4 duration-700">
          <h1 className="text-4xl font-bold font-headline mb-4">Bem-vindo, {userName}!</h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Sua jornada de transformação digital começa aqui. Escolha um módulo abaixo para continuar seus estudos.
          </p>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module, index) => {
            const placeholder = PlaceHolderImages[index % PlaceHolderImages.length];
            return (
              <Card 
                key={module.id} 
                className="group border-white/5 glass-card overflow-hidden cursor-pointer hover:border-accent/30 transition-all duration-300 hover:shadow-2xl hover:shadow-accent/10 animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => router.push(`/module/${module.id}`)}
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <Image 
                    src={placeholder.imageUrl} 
                    alt={module.nome}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint={placeholder.imageHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-accent/20 border border-accent/30 text-accent text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
                      Módulo {module.ordem}
                    </span>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl font-headline group-hover:text-accent transition-colors">{module.nome}</CardTitle>
                  <CardDescription className="line-clamp-2">{module.descricao}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest">Acessar conteúdo</span>
                    <div className="p-2 rounded-full bg-accent/10 group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300">
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>
    </div>
  )
}
