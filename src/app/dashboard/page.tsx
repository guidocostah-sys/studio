
"use client"

import { useRouter } from "next/navigation"
import { useAuth, useCollection, useUser, useMemoFirebase, useFirebase } from "@/firebase"
import { signOut } from "firebase/auth"
import { collection, query, orderBy } from "firebase/firestore"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LogOut, BookOpen, ChevronRight, User as UserIcon, Loader2, Sparkles } from "lucide-react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { useEffect } from "react"

interface Module {
  id: string
  name: string
  description?: string
  order: number
}

export default function Dashboard() {
  const { user, isUserLoading } = useUser()
  const auth = useAuth()
  const { firestore } = useFirebase()
  const router = useRouter()

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login")
    }
  }, [user, isUserLoading, router])

  const modulesQuery = useMemoFirebase(() => {
    if (!firestore) return null
    return query(collection(firestore, "modules"), orderBy("order"))
  }, [firestore])

  const { data: modules, isLoading: isModulesLoading } = useCollection<Module>(modulesQuery)

  const handleLogout = async () => {
    await signOut(auth)
    router.push("/login")
  }

  if (isUserLoading || isModulesLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Loader2 className="w-12 h-12 text-accent animate-spin" />
      </div>
    )
  }

  const userName = user?.email?.split("@")[0] || "Estudante"

  // Fallback data reflecting requested modules
  const displayModules = modules && modules.length > 0 ? modules : [
    { id: "1", name: "Mentalidade", description: "Fundamentos para uma carreira digital de impacto.", order: 1 },
    { id: "2", name: "Vídeos virais", description: "A arte de criar conteúdos que se espalham sozinhos.", order: 2 },
  ]

  return (
    <div className="min-h-screen bg-background pb-12">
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
              <UserIcon className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium capitalize">{userName}</span>
            </div>
            <Button variant="ghost" size="icon" onClick={handleLogout} className="text-muted-foreground hover:text-destructive">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <section className="container mx-auto px-4 py-12">
        {/* TELA DE BOAS-VINDAS (IMPACTO) */}
        <div className="mb-20 py-16 px-6 rounded-[2.5rem] bg-gradient-to-br from-primary/30 via-accent/5 to-background border border-white/5 animate-in fade-in zoom-in-95 duration-1000 text-center flex flex-col items-center shadow-2xl shadow-primary/10">
          <div className="p-4 mb-8 rounded-3xl bg-accent/20 text-accent w-fit animate-bounce">
            <Sparkles className="w-12 h-12" />
          </div>
          <h1 className="text-4xl md:text-7xl font-black font-headline mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-accent leading-tight">
            Bem-vindo ao <br className="hidden md:block" /> Mentalidade Digital
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mb-12 leading-relaxed">
            Se você aplicar tudo aqui, sua primeira venda é questão de tempo.
          </p>
          <Button 
            size="lg" 
            className="bg-accent text-accent-foreground hover:bg-accent/90 text-xl font-bold px-16 py-8 rounded-2xl shadow-2xl shadow-accent/20 group transition-all hover:scale-110 active:scale-95"
            onClick={() => document.getElementById('modules-section')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Começar agora
            <ChevronRight className="w-6 h-6 ml-2 group-hover:translate-x-2 transition-transform" />
          </Button>
        </div>

        <div id="modules-section" className="scroll-mt-24">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-2 h-8 bg-accent rounded-full" />
            <h2 className="text-2xl font-bold font-headline">Sua Trilha de Conhecimento</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayModules.map((module, index) => {
              const placeholder = PlaceHolderImages[index % PlaceHolderImages.length];
              return (
                <Card 
                  key={module.id} 
                  className="group border-white/5 glass-card overflow-hidden cursor-pointer hover:border-accent/30 transition-all duration-500 hover:shadow-2xl hover:shadow-accent/10 animate-in fade-in slide-in-from-bottom-4"
                  style={{ animationDelay: `${index * 150}ms` }}
                  onClick={() => router.push(`/module/${module.id}`)}
                >
                  <div className="relative h-56 w-full overflow-hidden">
                    <Image 
                      src={placeholder.imageUrl} 
                      alt={module.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      data-ai-hint={placeholder.imageHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80" />
                    <div className="absolute top-4 left-4">
                      <span className="px-4 py-1.5 rounded-full bg-accent/20 border border-accent/30 text-accent text-xs font-black uppercase tracking-widest backdrop-blur-md">
                        Módulo {module.order}
                      </span>
                    </div>
                  </div>
                  <CardHeader className="relative -mt-8 bg-background/50 backdrop-blur-md mx-4 rounded-2xl border border-white/5 mb-2">
                    <CardTitle className="text-2xl font-headline group-hover:text-accent transition-colors">{module.name}</CardTitle>
                    <CardDescription className="line-clamp-2 text-base">{module.description || "Inicie seus estudos neste módulo."}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between pt-4">
                      <span className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em]">Explorar Aulas</span>
                      <div className="p-3 rounded-xl bg-accent/10 group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-500 transform group-hover:rotate-12">
                        <ChevronRight className="w-5 h-5" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
