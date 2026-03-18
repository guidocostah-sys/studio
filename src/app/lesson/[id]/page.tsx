
"use client"

import { useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { useUser, useDoc, useMemoFirebase, useFirestore } from "@/firebase"
import { doc } from "firebase/firestore"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Sparkles, BookOpen, Loader2, Target, Zap, Lightbulb, CheckCircle2 } from "lucide-react"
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

  // Map lesson prefixes to module IDs
  const getModuleId = (lessonId: string) => {
    const numericId = lessonId.replace(/\D/g, '');
    return numericId || '1';
  }

  const currentModuleId = getModuleId(id as string);

  const lessonRef = useMemoFirebase(() => {
    if (!firestore || !id || !user) return null
    return doc(firestore, "modules", currentModuleId, "lessons", id as string)
  }, [firestore, id, user, currentModuleId])

  const { data: lesson, isLoading: isLessonLoading } = useDoc<LessonData>(lessonRef)

  if (isUserLoading || (user && isLessonLoading)) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Loader2 className="w-12 h-12 text-accent animate-spin" />
      </div>
    )
  }

  if (!user) return null

  let displayLesson: LessonData;

  if (lesson) {
    displayLesson = lesson;
  } else if (id === "m1" || id === "1") {
    displayLesson = {
      id: "m1",
      title: "📚 Fundamentos",
      moduleId: "1",
      content: `
        <h2>📚 Fundamentos</h2>
        <p>Você não vende produto, vende transformação.</p>
        <p>Sem conteúdo = sem vendas</p>
        <p>Consistência vence talento</p>
        
        <div className="mt-8 p-6 rounded-2xl bg-accent/5 border border-accent/10">
          <h2 className="text-accent flex items-center gap-2 mb-4">
            <Target className="w-5 h-5" />
            Base para o Sucesso:
          </h2>
          <ul>
            <li>• Escolha um nicho</li>
            <li>• Defina um público</li>
            <li>• Tenha uma promessa clara</li>
          </ul>
        </div>
      `
    }
  } else if (id === "m2" || id === "2") {
    const strategies = [
      "Conteúdo de dor",
      "Conteúdo de solução",
      "Prova simples",
      "CTA forte",
      "Story bastidor",
      "Sequência de conteúdo",
      "Repetição inteligente",
      "Curiosidade",
      "Simplicidade",
      "Frequência (1 a 3 por dia)"
    ];

    displayLesson = {
      id: "m2",
      title: "🚀 Estratégias Orgânicas",
      moduleId: "2",
      content: `
        <div class="space-y-8">
          <div class="flex items-center gap-3 p-4 bg-accent/10 border border-accent/20 rounded-2xl">
            <div class="w-10 h-10 rounded-full bg-accent flex items-center justify-center shadow-lg shadow-accent/20 text-background">
              <Zap class="w-6 h-6" />
            </div>
            <p class="text-white font-bold text-lg mb-0">As 10 Chaves do Tráfego Orgânico:</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${strategies.map((item, idx) => `
              <div class="flex items-center gap-4 p-5 bg-white/5 border border-white/10 rounded-xl hover:border-accent/40 transition-all group animate-in fade-in slide-in-from-bottom-2" style="animation-delay: ${idx * 50}ms">
                <div class="w-10 h-10 rounded-lg bg-accent/20 text-accent flex items-center justify-center font-black text-sm shrink-0 group-hover:bg-accent group-hover:text-background transition-all">
                  ${idx + 1}
                </div>
                <span class="font-bold text-muted-foreground group-hover:text-white transition-colors">${item}</span>
              </div>
            `).join('')}
          </div>

          <div class="mt-8 p-6 bg-secondary/50 border border-white/5 rounded-2xl">
            <h3 class="text-accent font-bold mb-4 flex items-center gap-2">
              <CheckCircle2 class="w-5 h-5" />
              Dica de Ouro:
            </h3>
            <p class="mb-0">O segredo não é postar muito, é postar o conteúdo certo para a pessoa certa.</p>
          </div>
        </div>
      `
    }
  } else if (id === "m3" || id === "3") {
    displayLesson = {
      id: "m3",
      title: "📲 Criar Conta (Kiwify / Cakto)",
      moduleId: "3",
      content: `
        <h2>📲 Configuração de Plataforma</h2>
        <p>Siga estes passos para ter seu checkout pronto:</p>
        <ul className="space-y-4 mt-6">
          <li className="flex gap-4 items-start">
            <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shrink-0 text-xs font-bold text-background">1</div>
            <p>Criar conta na Kiwify ou Cakto</p>
          </li>
          <li className="flex gap-4 items-start">
            <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shrink-0 text-xs font-bold text-background">2</div>
            <p>Colocar email e senha</p>
          </li>
          <li className="flex gap-4 items-start">
            <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shrink-0 text-xs font-bold text-background">3</div>
            <p>Confirmar email</p>
          </li>
          <li className="flex gap-4 items-start">
            <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shrink-0 text-xs font-bold text-background">4</div>
            <p>Completar dados (nome e CPF)</p>
          </li>
          <li className="flex gap-4 items-start">
            <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shrink-0 text-xs font-bold text-background">5</div>
            <p>Ir em produtos</p>
          </li>
          <li className="flex gap-4 items-start">
            <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shrink-0 text-xs font-bold text-background">6</div>
            <p>Criar produto</p>
          </li>
        </ul>
      `
    }
  } else if (id === "m4" || id === "4") {
    displayLesson = {
      id: "m4",
      title: "💰 Criar Produto",
      moduleId: "4",
      content: `
        <h2>💰 Criar Produto Digital</h2>
        <div className="space-y-6 mt-8">
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="text-accent font-bold mb-2">Checklist de Criação:</h3>
            <ul className="space-y-2">
              <li>• Nome do produto atrativo</li>
              <li>• Descrição simples e direta</li>
              <li>• Preço sugerido: <strong>R$19 a R$29</strong></li>
              <li>• Subir conteúdo (PDF ou Aulas)</li>
              <li>• Gerar link de venda</li>
            </ul>
          </div>
        </div>
      `
    }
  } else if (id === "m5" || id === "5") {
    displayLesson = {
      id: "m5",
      title: "📈 Como Escalar",
      moduleId: "5",
      content: `
        <h2>📈 Como Escalar suas Vendas</h2>
        <p>Depois das primeiras vendas, é hora de acelerar:</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
          <div className="p-4 rounded-xl bg-accent/10 border border-accent/20 flex items-center gap-3">
            <Zap className="w-5 h-5 text-accent" />
            <span>Melhorar conteúdo</span>
          </div>
          <div className="p-4 rounded-xl bg-accent/10 border border-accent/20 flex items-center gap-3">
            <Zap className="w-5 h-5 text-accent" />
            <span>Postar mais vídeos</span>
          </div>
          <div className="p-4 rounded-xl bg-accent/10 border border-accent/20 flex items-center gap-3">
            <Zap className="w-5 h-5 text-accent" />
            <span>Testar novos ganchos</span>
          </div>
          <div className="p-4 rounded-xl bg-accent/10 border border-accent/20 flex items-center gap-3">
            <Zap className="w-5 h-5 text-accent" />
            <span>Criar stories diários</span>
          </div>
          <div className="p-4 rounded-xl bg-accent/10 border border-accent/20 flex items-center gap-3">
            <Zap className="w-5 h-5 text-accent" />
            <span>Responder directs rápido</span>
          </div>
          <div className="p-4 rounded-xl bg-accent/10 border border-accent/20 flex items-center gap-3">
            <Zap className="w-5 h-5 text-accent" />
            <span>Criar grupos de suporte</span>
          </div>
        </div>
      `
    }
  } else if (id === "m6" || id === "6") {
    displayLesson = {
      id: "m6",
      title: "🎭 Perfis: Dark vs Rosto",
      moduleId: "6",
      content: `
        <h2>🎭 Escolha seu Estilo de Perfil</h2>
        <div className="space-y-8 mt-8">
          <div className="p-6 rounded-2xl bg-secondary/50 border border-white/5">
            <h3 className="font-bold text-xl mb-4 text-white">Perfil Dark (Sem aparecer)</h3>
            <ul className="text-muted-foreground space-y-2">
              <li>• Não precisa mostrar o rosto</li>
              <li>• Usa frases, vídeos e imagens</li>
              <li>• Foco total em curiosidade</li>
            </ul>
          </div>
          <div className="p-6 rounded-2xl bg-accent/5 border border-accent/10">
            <h3 className="font-bold text-xl mb-4 text-accent">Perfil com Rosto</h3>
            <ul className="text-muted-foreground space-y-2">
              <li>• Gera muito mais confiança</li>
              <li>• Taxa de conversão em vendas maior</li>
            </ul>
          </div>
          <div className="bg-brand-gradient p-4 rounded-xl text-center font-bold">
            💡 Dica: Comece no Dark e depois apareça para escalar!
          </div>
        </div>
      `
    }
  } else if (id === "m7" || id === "7") {
    const productIdeas = [
      "Como fazer a primeira venda", 
      "Como crescer no Instagram", 
      "Como criar vídeos virais", 
      "Mentalidade para ganhar dinheiro",
      "Como sair do zero no digital", 
      "Como vender sem aparecer", 
      "Como criar renda extra", 
      "Como usar o TikTok pra vender",
      "Como criar um produto digital", 
      "Como vender como afiliado", 
      "Como fazer conteúdo viral", 
      "Como ganhar seguidores",
      "Como usar WhatsApp pra vender", 
      "Como montar funil simples", 
      "Como parar de procrastinar", 
      "Como criar disciplina",
      "Como fazer dinheiro com celular", 
      "Como editar vídeos simples", 
      "Como criar perfil do zero", 
      "Como ganhar dinheiro todos os dias"
    ];

    displayLesson = {
      id: "m7",
      title: "🧠 Produtos Lucrativos",
      moduleId: "7",
      content: `
        <div class="space-y-8">
          <div class="flex items-center gap-3 p-4 bg-accent/10 border border-accent/20 rounded-2xl">
            <div class="w-10 h-10 rounded-full bg-accent flex items-center justify-center shadow-lg shadow-accent/20">
              <span class="text-lg">💡</span>
            </div>
            <p class="text-white font-bold text-lg mb-0">Você pode criar esses produtos:</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${productIdeas.map((item, idx) => `
              <div class="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl hover:border-accent/40 transition-all group animate-in fade-in slide-in-from-bottom-2" style="animation-delay: ${idx * 50}ms">
                <div class="w-10 h-10 rounded-lg bg-accent/20 text-accent flex items-center justify-center font-black text-sm shrink-0 group-hover:bg-accent group-hover:text-background transition-all">
                  ${idx + 1}
                </div>
                <span class="font-medium text-muted-foreground group-hover:text-white transition-colors">${item}</span>
              </div>
            `).join('')}
          </div>

          <div class="mt-8 p-6 bg-brand-gradient rounded-2xl text-center">
            <p class="font-black text-xl mb-0 italic">Contínua...</p>
          </div>
        </div>
      `
    }
  } else {
    displayLesson = {
      id: id as string,
      title: "Aula em Preparação",
      moduleId: currentModuleId,
      content: `
        <h1>Em breve</h1>
        <p>Estamos preparando o melhor conteúdo para você. Volte em breve para conferir os detalhes desta aula.</p>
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
            <span className="hidden sm:inline">Voltar</span>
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
          <h1 className="text-4xl sm:text-5xl font-bold font-headline mb-8 leading-tight">
            {displayLesson.title}
          </h1>

          <div 
            className="lesson-content prose prose-invert prose-purple max-w-none text-muted-foreground text-lg"
            dangerouslySetInnerHTML={{ __html: displayLesson.content }}
          />

          <div className="mt-16 pt-12 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left">
              <h3 className="text-xl font-bold font-headline mb-1">Dúvidas?</h3>
              <p className="text-muted-foreground">Fale com o suporte no WhatsApp.</p>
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
