
"use client"

import { useRouter } from "next/navigation"
import { useAuth, useCollection, useUser, useMemoFirebase, useFirebase } from "@/firebase"
import { signOut } from "firebase/auth"
import { collection, query, orderBy } from "firebase/firestore"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { LogOut, BookOpen, ChevronRight, User as UserIcon, Loader2, Sparkles, CheckCircle, Trophy, Share2 } from "lucide-react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { useEffect } from "react"
import { useToast } from "@/hooks/use-toast"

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
  const { toast } = useToast()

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

  const handleShare = async () => {
    const shareData = {
      title: 'Mentalidade Digital',
      text: 'Aprenda a fazer sua primeira venda no digital! Acesse meu treinamento:',
      url: window.location.origin,
    }

    try {
      if (navigator.share) {
        await navigator.share(shareData)
      } else {
        await navigator.clipboard.writeText(window.location.origin)
        toast({
          title: "Link copiado!",
          description: "O link do app foi copiado para sua área de transferência.",
        })
      }
    } catch (err) {
      console.error('Erro ao compartilhar:', err)
    }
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
    { id: "1", name: "📚 Fundamentos", description: "Venda transformação, não apenas um produto.", order: 1 },
    { id: "2", name: "🚀 Estratégias Orgânicas", description: "O segredo para vender sem gastar em anúncios.", order: 2 },
    { id: "3", name: "📲 Criar Conta (Kiwify/Cakto)", description: "Passo a passo para configurar sua plataforma.", order: 3 },
    { id: "4", name: "💰 Criar Produto", description: "Como configurar seu produto digital do zero.", order: 4 },
    { id: "5", name: "📈 Como Escalar", description: "Aumente suas vendas e alcance o próximo nível.", order: 5 },
    { id: "6", name: "🎭 Perfis Dark vs Rosto", description: "Escolha a melhor estratégia de exposição.", order: 6 },
    { id: "7", name: "🧠 Ideias de Produtos", description: "20 nichos lucrativos para você começar.", order: 7 },
  ]

  const progressPercentage = 15;

  return (
    <div className="min-h-screen bg-background pb-12">
      <header className="sticky top-0 z-10 border-b border-white/5 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-gradient rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
              <BookOpen className="w-6 h-6" />
            </div>
            <span className="font-bold text-lg font-headline hidden sm:block">Mentalidade Digital</span>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <Button variant="ghost" size="icon" onClick={handleShare} className="text-accent hover:bg-accent/10">
              <Share2 className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/50 border border-white/5">
              <UserIcon className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium capitalize truncate max-w-[80px] sm:max-w-[100px]">{userName}</span>
            </div>
            <Button variant="ghost" size="icon" onClick={handleLogout} className="text-muted-foreground hover:text-destructive">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <section className="container mx-auto px-4 py-12">
        <div className="mb-12 py-16 px-6 rounded-[2rem] bg-brand-gradient border border-white/10 animate-in fade-in zoom-in-95 duration-1000 text-center flex flex-col items-center shadow-2xl shadow-primary/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
          <div className="p-4 mb-8 rounded-full bg-background/20 w-fit animate-bounce relative z-10">
            <Trophy className="w-12 h-12" />
          </div>
          <h1 className="text-4xl md:text-7xl font-black font-headline mb-6 leading-tight relative z-10 drop-shadow-sm">
            Mentalidade Digital <br className="hidden md:block" /> Do Zero à Venda
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-2xl mb-12 leading-relaxed font-medium relative z-10">
            Aprenda a criar seu império digital com as estratégias que realmente funcionam.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 relative z-10">
            <Button 
              size="lg" 
              className="bg-background text-primary hover:bg-background/90 text-xl font-bold px-16 py-8 rounded-xl shadow-2xl group transition-all hover:scale-105 active:scale-95"
              onClick={() => document.getElementById('modules-section')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Iniciar Treinamento
              <ChevronRight className="w-6 h-6 ml-2 group-hover:translate-x-2 transition-transform" />
            </Button>
            <Button 
              variant="outline"
              size="lg"
              className="border-white/20 bg-white/5 backdrop-blur-md text-white hover:bg-white/10 text-xl font-bold px-8 py-8 rounded-xl"
              onClick={handleShare}
            >
              <Share2 className="w-6 h-6 mr-2" />
              Indicar App
            </Button>
          </div>
        </div>

        <Card className="mb-16 border-white/5 glass-card overflow-hidden shadow-xl shadow-black/20">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
              <div>
                <h2 className="text-2xl font-bold font-headline mb-1 flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-accent" />
                  Seu Progresso
                </h2>
                <p className="text-muted-foreground">Continue focado no seu objetivo.</p>
              </div>
              <div className="text-right">
                <span className="text-5xl font-black text-accent">{progressPercentage}%</span>
                <span className="text-muted-foreground ml-2 uppercase tracking-widest text-xs font-bold block">Concluído</span>
              </div>
            </div>
            <Progress value={progressPercentage} className="h-4 bg-secondary/50 overflow-hidden rounded-full" />
          </CardContent>
        </Card>

        <div id="modules-section" className="scroll-mt-24">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-2 h-8 bg-brand-gradient rounded-full shadow-lg shadow-primary/30" />
            <h2 className="text-3xl font-black font-headline uppercase tracking-tight">Trilha de Aprendizado</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {displayModules.map((module, index) => {
              const placeholder = (PlaceHolderImages && PlaceHolderImages.length > 0) 
                ? PlaceHolderImages[index % PlaceHolderImages.length]
                : { imageUrl: "https://picsum.photos/seed/default/800/600", imageHint: "placeholder" };
                
              const isCompleted = index === 0;
              const isCurrent = index === 1;

              return (
                <Card 
                  key={module.id} 
                  className="group border-white/5 glass-card overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl animate-in fade-in slide-in-from-bottom-4 hover:border-accent/40 hover:shadow-accent/10"
                  style={{ animationDelay: `${index * 100}ms` }}
                  onClick={() => router.push(`/module/${module.id}`)}
                >
                  <div className="relative h-64 w-full overflow-hidden">
                    <Image 
                      src={placeholder.imageUrl} 
                      alt={module.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      data-ai-hint={placeholder.imageHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-90" />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="px-3 py-1.5 rounded-lg bg-brand-gradient text-xs uppercase tracking-widest shadow-lg">
                        Módulo {module.order}
                      </span>
                      {isCompleted && (
                        <Badge className="bg-green-500/90 text-white border-none shadow-lg py-1 px-2.5">
                          <CheckCircle className="w-3.5 h-3.5 mr-1" /> Concluído
                        </Badge>
                      )}
                    </div>
                  </div>
                  <CardHeader className="relative -mt-12 bg-card/90 backdrop-blur-2xl mx-4 rounded-xl border border-white/10 mb-2 shadow-xl">
                    <CardTitle className="text-xl font-black font-headline transition-colors group-hover:text-accent">{module.name}</CardTitle>
                    <CardDescription className="line-clamp-1 text-sm text-muted-foreground/80">{module.description || "Inicie seus estudos neste módulo."}</CardDescription>
                  </CardHeader>
                  <CardContent className="px-6 pb-6 pt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">
                        Explorar Módulo
                      </span>
                      <div className="w-10 h-10 rounded-lg bg-brand-gradient flex items-center justify-center group-hover:scale-105 transition-transform duration-300 shadow-lg shadow-primary/20">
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
