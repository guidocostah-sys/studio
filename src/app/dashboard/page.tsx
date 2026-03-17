
"use client"

import { useRouter } from "next/navigation"
import { useAuth, useCollection, useUser, useMemoFirebase, useFirebase } from "@/firebase"
import { signOut } from "firebase/auth"
import { collection, query, orderBy } from "firebase/firestore"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { LogOut, BookOpen, ChevronRight, User as UserIcon, Loader2, Sparkles, CheckCircle, Lock, CirclePlay } from "lucide-react"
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
    // Só cria a query se o usuário estiver logado e o firestore disponível
    if (!firestore || !user) return null
    return query(collection(firestore, "modules"), orderBy("order"))
  }, [firestore, user])

  const { data: modules, isLoading: isModulesLoading } = useCollection<Module>(modulesQuery)

  const handleLogout = async () => {
    await signOut(auth)
    router.push("/login")
  }

  // Mostra loader enquanto verifica o usuário ou carrega módulos (se houver usuário)
  if (isUserLoading || (user && isModulesLoading)) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Loader2 className="w-12 h-12 text-accent animate-spin" />
      </div>
    )
  }

  // Se não houver usuário, o useEffect redirecionará, então retornamos null
  if (!user) return null

  const userName = user?.email?.split("@")[0] || "Estudante"

  // Fallback data reflecting requested modules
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
        <div className="mb-12 py-16 px-6 rounded-[2.5rem] bg-gradient-to-br from-primary/30 via-accent/5 to-background border border-white/5 animate-in fade-in zoom-in-95 duration-1000 text-center flex flex-col items-center shadow-2xl shadow-primary/10">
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

        <Card className="mb-16 border-white/5 glass-card overflow-hidden">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
              <div>
                <h2 className="text-2xl font-bold font-headline mb-1 flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-accent" />
                  Seu Progresso
                </h2>
                <p className="text-muted-foreground italic">"O sucesso é a soma de pequenos esforços repetidos dia após dia."</p>
              </div>
              <div className="text-right">
                <span className="text-4xl font-black text-accent">{progressPercentage}%</span>
                <span className="text-muted-foreground ml-2 uppercase tracking-widest text-sm font-bold">Concluído</span>
              </div>
            </div>
            <Progress value={progressPercentage} className="h-4 bg-secondary/50" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-8">
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/5">
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-bold uppercase">Módulo 1</p>
                  <p className="font-bold">Concluído</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-accent/10 border border-accent/20">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent animate-pulse">
                  <CirclePlay className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-accent font-bold uppercase">Módulo 2</p>
                  <p className="font-bold">Em aula</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/5 opacity-50">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-muted-foreground">
                  <Lock className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-bold uppercase">Módulo 3</p>
                  <p className="font-bold">Bloqueado</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/5 opacity-50">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-muted-foreground">
                  <Lock className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-bold uppercase">Módulo 4</p>
                  <p className="font-bold">Bloqueado</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/5 opacity-50">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-muted-foreground">
                  <Lock className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-bold uppercase">Módulo 5</p>
                  <p className="font-bold">Bloqueado</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div id="modules-section" className="scroll-mt-24">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-2 h-8 bg-accent rounded-full" />
            <h2 className="text-2xl font-bold font-headline">Sua Trilha de Conhecimento</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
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
                  className={`group border-white/5 glass-card overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl animate-in fade-in slide-in-from-bottom-4 ${isLocked ? 'opacity-70 grayscale pointer-events-none' : 'hover:border-accent/30 hover:shadow-accent/10'}`}
                  style={{ animationDelay: `${index * 150}ms` }}
                  onClick={() => !isLocked && router.push(`/module/${module.id}`)}
                >
                  <div className="relative h-64 w-full overflow-hidden">
                    <Image 
                      src={placeholder.imageUrl} 
                      alt={module.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      data-ai-hint={placeholder.imageHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80" />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="px-4 py-1.5 rounded-full bg-accent/20 border border-accent/30 text-accent text-xs font-black uppercase tracking-widest backdrop-blur-md">
                        Módulo {module.order}
                      </span>
                      {isCompleted && (
                        <Badge className="bg-green-500/80 text-white border-none backdrop-blur-md">
                          <CheckCircle className="w-3 h-3 mr-1" /> Concluído
                        </Badge>
                      )}
                      {isCurrent && (
                        <Badge className="bg-accent/80 text-accent-foreground border-none backdrop-blur-md">
                          Em aula
                        </Badge>
                      )}
                      {isLocked && (
                        <Badge variant="secondary" className="bg-white/10 text-white border-none backdrop-blur-md">
                          <Lock className="w-3 h-3 mr-1" /> Bloqueado
                        </Badge>
                      )}
                    </div>
                  </div>
                  <CardHeader className="relative -mt-12 bg-background/50 backdrop-blur-md mx-6 rounded-2xl border border-white/5 mb-2">
                    <CardTitle className={`text-2xl font-headline transition-colors ${!isLocked && 'group-hover:text-accent'}`}>{module.name}</CardTitle>
                    <CardDescription className="line-clamp-2 text-base">{module.description || "Inicie seus estudos neste módulo."}</CardDescription>
                  </CardHeader>
                  <CardContent className="px-6 pb-6">
                    <div className="flex items-center justify-between pt-4">
                      <span className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em]">
                        {isLocked ? "Complete o anterior" : "Explorar Aulas"}
                      </span>
                      {!isLocked && (
                        <div className="p-3 rounded-xl bg-accent/10 group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-500 transform group-hover:rotate-12">
                          <ChevronRight className="w-5 h-5" />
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
