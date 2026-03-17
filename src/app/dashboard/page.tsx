"use client"

import { useRouter } from "next/navigation"
import { useAuth, useCollection, useUser, useMemoFirebase, useFirebase } from "@/firebase"
import { signOut } from "firebase/auth"
import { collection, query, orderBy } from "firebase/firestore"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { LogOut, BookOpen, ChevronRight, User as UserIcon, Loader2, Sparkles, CheckCircle, Lock, CirclePlay, Trophy } from "lucide-react"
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
    if (!firestore || !user) return null
    return query(collection(firestore, "modules"), orderBy("order"))
  }, [firestore, user])

  const { data: modules, isLoading: isModulesLoading } = useCollection<Module>(modulesQuery)

  const handleLogout = async () => {
    await signOut(auth)
    router.push("/login")
  }

  if (isUserLoading || (user && isModulesLoading)) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Loader2 className="w-12 h-12 text-accent animate-spin" />
      </div>
    )
  }

  if (!user) return null

  const userName = user?.email?.split("@")[0] || "Estudante"

  const displayModules = modules && modules.length > 0 ? modules : [
    { id: "1", name: "Mentalidade Digital", description: "Fundamentos para uma carreira digital de impacto.", order: 1 },
    { id: "2", name: "Vídeos Virais", description: "A arte de criar conteúdos que se espalham sozinhos.", order: 2 },
    { id: "3", name: "Como Ganhar Dinheiro", description: "Estratégias práticas para monetizar seu conhecimento digital.", order: 3 },
    { id: "4", name: "Vendas no Direct", description: "Domine a arte de converter seguidores em clientes via chat.", order: 4 },
    { id: "5", name: "Execução", description: "Hora de colocar a mão na massa e fazer acontecer.", order: 5 },
  ]

  const progressPercentage = 20;

  return (
    <div className="min-h-screen bg-background pb-12">
      <header className="sticky top-0 z-10 border-b border-white/5 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-gradient rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-lg font-headline hidden sm:block">Mentalidade Digital</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/50 border border-white/5">
              <UserIcon className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium capitalize truncate max-w-[100px]">{userName}</span>
            </div>
            <Button variant="ghost" size="icon" onClick={handleLogout} className="text-muted-foreground hover:text-destructive">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <section className="container mx-auto px-4 py-12">
        <div className="mb-12 py-16 px-6 rounded-[3rem] bg-brand-gradient border border-white/10 animate-in fade-in zoom-in-95 duration-1000 text-center flex flex-col items-center shadow-2xl shadow-primary/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
          <div className="p-4 mb-8 rounded-full bg-white/20 text-white w-fit animate-bounce relative z-10">
            <Trophy className="w-12 h-12" />
          </div>
          <h1 className="text-4xl md:text-7xl font-black font-headline mb-6 text-white leading-tight relative z-10 drop-shadow-lg">
            Sua primeira venda <br className="hidden md:block" /> é o nosso objetivo
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mb-12 leading-relaxed font-medium relative z-10">
            Aplique o que aprender aqui e veja os resultados aparecerem.
          </p>
          <Button 
            size="lg" 
            className="bg-white text-primary hover:bg-white/90 text-xl font-bold px-16 py-8 rounded-2xl shadow-2xl group transition-all hover:scale-110 active:scale-95 relative z-10"
            onClick={() => document.getElementById('modules-section')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Acessar Aulas
            <ChevronRight className="w-6 h-6 ml-2 group-hover:translate-x-2 transition-transform" />
          </Button>
        </div>

        <Card className="mb-16 border-white/5 glass-card overflow-hidden shadow-xl shadow-black/20">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
              <div>
                <h2 className="text-2xl font-bold font-headline mb-1 flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-accent" />
                  Progresso na Trilha
                </h2>
                <p className="text-muted-foreground">O sucesso exige consistência.</p>
              </div>
              <div className="text-right">
                <span className="text-5xl font-black text-accent">{progressPercentage}%</span>
                <span className="text-muted-foreground ml-2 uppercase tracking-widest text-xs font-bold block">Concluído</span>
              </div>
            </div>
            <Progress value={progressPercentage} className="h-5 bg-secondary/50 overflow-hidden rounded-full shadow-inner" />
          </CardContent>
        </Card>

        <div id="modules-section" className="scroll-mt-24">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-3 h-10 bg-brand-gradient rounded-full shadow-lg shadow-primary/30" />
            <h2 className="text-3xl font-black font-headline uppercase tracking-tight">Conteúdo Exclusivo</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
            {displayModules.map((module, index) => {
              const placeholder = (PlaceHolderImages && PlaceHolderImages.length > 0) 
                ? PlaceHolderImages[index % PlaceHolderImages.length]
                : { imageUrl: "https://picsum.photos/seed/default/800/600", imageHint: "placeholder" };
                
              const isCompleted = index === 0;
              const isCurrent = index === 1;
              const isLocked = index > 1;

              return (
                <Card 
                  key={module.id} 
                  className={`group border-white/5 glass-card overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl animate-in fade-in slide-in-from-bottom-4 ${isLocked ? 'opacity-60 grayscale pointer-events-none' : 'hover:border-accent/40 hover:shadow-accent/10'}`}
                  style={{ animationDelay: `${index * 150}ms` }}
                  onClick={() => !isLocked && router.push(`/module/${module.id}`)}
                >
                  <div className="relative h-72 w-full overflow-hidden">
                    <Image 
                      src={placeholder.imageUrl} 
                      alt={module.name}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-110"
                      data-ai-hint={placeholder.imageHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-90" />
                    <div className="absolute top-6 left-6 flex gap-2">
                      <span className="px-4 py-2 rounded-xl bg-brand-gradient text-white text-xs font-black uppercase tracking-widest backdrop-blur-md shadow-lg">
                        Módulo {module.order}
                      </span>
                      {isCompleted && (
                        <Badge className="bg-green-500/90 text-white border-none backdrop-blur-md shadow-lg py-1.5 px-3">
                          <CheckCircle className="w-4 h-4 mr-1.5" /> Concluído
                        </Badge>
                      )}
                      {isCurrent && (
                        <Badge className="bg-accent/90 text-accent-foreground border-none backdrop-blur-md shadow-lg py-1.5 px-3">
                          Assistindo
                        </Badge>
                      )}
                    </div>
                  </div>
                  <CardHeader className="relative -mt-16 bg-card/80 backdrop-blur-2xl mx-6 rounded-3xl border border-white/10 mb-2 shadow-2xl">
                    <CardTitle className={`text-2xl font-black font-headline transition-colors ${!isLocked && 'group-hover:text-accent'}`}>{module.name}</CardTitle>
                    <CardDescription className="line-clamp-2 text-base text-muted-foreground/80">{module.description || "Inicie seus estudos neste módulo."}</CardDescription>
                  </CardHeader>
                  <CardContent className="px-6 pb-8">
                    <div className="flex items-center justify-between pt-6">
                      <span className="text-sm font-black text-muted-foreground uppercase tracking-[0.2em]">
                        {isLocked ? "Complete o anterior" : "Explorar Módulo"}
                      </span>
                      {!isLocked && (
                        <div className="w-12 h-12 rounded-2xl bg-brand-gradient text-white flex items-center justify-center group-hover:scale-110 transition-all duration-500 shadow-lg shadow-primary/20">
                          <ChevronRight className="w-6 h-6" />
                        </div>
                      )}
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
