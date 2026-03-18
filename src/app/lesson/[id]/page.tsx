
"use client"

import { useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { useUser, useDoc, useMemoFirebase, useFirestore } from "@/firebase"
import { doc } from "firebase/firestore"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Sparkles, BookOpen, Loader2, Target, Zap, Lightbulb, CheckCircle2, Layout, CreditCard, Rocket, Users, ShieldCheck } from "lucide-react"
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

  // Manual mapping of module content with structured HTML
  if (lesson) {
    displayLesson = lesson;
  } else if (id === "m1" || id === "1") {
    const pillars = ["Escolha um nicho", "Defina um público", "Tenha uma promessa clara"];
    displayLesson = {
      id: "m1",
      title: "📚 Fundamentos",
      moduleId: "1",
      content: `
        <div class="space-y-8">
          <div class="flex items-center gap-3 p-6 bg-accent/10 border border-accent/20 rounded-2xl">
            <div class="w-12 h-12 rounded-xl bg-accent flex items-center justify-center shadow-lg shadow-accent/20 text-background shrink-0">
              <Target class="w-7 h-7" />
            </div>
            <div>
              <p class="text-white font-black text-xl mb-0">Transformação > Produto</p>
              <p class="text-muted-foreground text-sm mb-0">O segredo está no valor que você entrega.</p>
            </div>
          </div>

          <div class="grid grid-cols-1 gap-4">
            <div class="p-6 bg-white/5 border border-white/10 rounded-2xl">
              <p class="mb-4">Sem conteúdo = sem vendas. Consistência vence talento.</p>
            </div>
          </div>

          <h3 class="text-white font-black text-2xl mb-4 flex items-center gap-2">Base para o Sucesso:</h3>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            ${pillars.map((item, idx) => `
              <div class="p-6 bg-white/5 border border-white/10 rounded-xl text-center group hover:border-accent/40 transition-all">
                <div class="w-10 h-10 rounded-full bg-accent/20 text-accent flex items-center justify-center mx-auto mb-4 font-black">
                  ${idx + 1}
                </div>
                <span class="font-bold text-muted-foreground group-hover:text-white">${item}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `
    }
  } else if (id === "m2" || id === "2") {
    const strategies = ["Conteúdo de dor", "Conteúdo de solução", "Prova simples", "CTA forte", "Story bastidor", "Sequência de conteúdo", "Repetição inteligente", "Curiosidade", "Simplicidade", "Frequência (1 a 3 por dia)"];
    displayLesson = {
      id: "m2",
      title: "🚀 Estratégias Orgânicas",
      moduleId: "2",
      content: `
        <div class="space-y-8">
          <div class="flex items-center gap-3 p-4 bg-accent/10 border border-accent/20 rounded-2xl">
            <div class="w-10 h-10 rounded-full bg-accent flex items-center justify-center shadow-lg shadow-accent/20 text-background shrink-0">
              <Zap class="w-6 h-6" />
            </div>
            <p class="text-white font-bold text-lg mb-0">As 10 Chaves do Tráfego Orgânico:</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${strategies.map((item, idx) => `
              <div class="flex items-center gap-4 p-5 bg-white/5 border border-white/10 rounded-xl hover:border-accent/40 transition-all group">
                <div class="w-10 h-10 rounded-lg bg-accent/20 text-accent flex items-center justify-center font-black text-sm shrink-0">
                  ${idx + 1}
                </div>
                <span class="font-bold text-muted-foreground group-hover:text-white">${item}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `
    }
  } else if (id === "m3" || id === "3") {
    const steps = ["Criar conta (Kiwify/Cakto)", "Colocar email e senha", "Confirmar email", "Completar dados (Nome/CPF)", "Ir em produtos", "Criar produto"];
    displayLesson = {
      id: "m3",
      title: "📲 Criar Conta (Kiwify / Cakto)",
      moduleId: "3",
      content: `
        <div class="space-y-8">
          <div class="flex items-center gap-3 p-6 bg-secondary rounded-2xl border border-white/5">
            <Layout class="w-10 h-10 text-accent" />
            <p class="text-white font-bold text-lg mb-0">Configuração de Plataforma</p>
          </div>
          <div class="space-y-4">
            ${steps.map((item, idx) => `
              <div class="flex items-center gap-6 p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors group">
                <div class="w-12 h-12 rounded-full bg-accent text-background flex items-center justify-center font-black text-xl shrink-0">
                  ${idx + 1}
                </div>
                <span class="text-lg font-bold text-muted-foreground group-hover:text-white">${item}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `
    }
  } else if (id === "m4" || id === "4") {
    const checklist = ["Nome do produto atrativo", "Descrição simples e direta", "Preço sugerido: R$19 a R$29", "Subir conteúdo (PDF ou Aulas)", "Gerar link de venda"];
    displayLesson = {
      id: "m4",
      title: "💰 Criar Produto",
      moduleId: "4",
      content: `
        <div class="space-y-8">
          <div class="p-8 rounded-[2rem] bg-brand-gradient text-center shadow-2xl shadow-primary/20">
            <CreditCard class="w-12 h-12 mx-auto mb-4" />
            <h3 class="text-3xl font-black mb-2">Checklist de Criação</h3>
            <p class="font-medium opacity-80">Siga cada passo para o sucesso.</p>
          </div>
          <div class="grid grid-cols-1 gap-4">
            ${checklist.map((item, idx) => `
              <div class="flex items-center gap-4 p-6 bg-white/5 border border-white/10 rounded-2xl group hover:border-accent/40 transition-all">
                <div class="w-8 h-8 rounded-lg bg-accent/20 text-accent flex items-center justify-center shrink-0">
                  <CheckCircle2 class="w-5 h-5" />
                </div>
                <span class="font-bold text-lg text-muted-foreground group-hover:text-white">${item}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `
    }
  } else if (id === "m5" || id === "5") {
    const scale = ["Melhorar conteúdo", "Postar mais vídeos", "Testar novos ganchos", "Criar stories diários", "Responder directs rápido", "Criar grupos de suporte"];
    displayLesson = {
      id: "m5",
      title: "📈 Como Escalar",
      moduleId: "5",
      content: `
        <div class="space-y-8">
          <div class="flex items-center gap-4 p-6 bg-accent/5 border border-accent/20 rounded-2xl">
            <Rocket class="w-10 h-10 text-accent animate-bounce" />
            <p class="text-white font-black text-xl mb-0">O Próximo Nível</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${scale.map((item, idx) => `
              <div class="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-accent/10 hover:border-accent/30 transition-all group">
                <div class="flex items-center gap-3 mb-2">
                  <Zap class="w-5 h-5 text-accent" />
                  <span class="font-black text-accent uppercase text-xs tracking-widest">Estratégia ${idx + 1}</span>
                </div>
                <p class="font-bold text-lg mb-0 text-muted-foreground group-hover:text-white">${item}</p>
              </div>
            `).join('')}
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
        <div class="space-y-8">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="p-8 rounded-3xl bg-secondary/50 border border-white/5 hover:border-white/20 transition-all group">
              <Users class="w-10 h-10 text-white mb-6" />
              <h3 class="font-black text-2xl mb-4 text-white">Perfil Dark</h3>
              <ul class="space-y-3 text-muted-foreground">
                <li class="flex items-center gap-2">• Não precisa aparecer</li>
                <li class="flex items-center gap-2">• Usa frases e vídeos</li>
                <li class="flex items-center gap-2">• Foco total em curiosidade</li>
              </ul>
            </div>
            <div class="p-8 rounded-3xl bg-accent/5 border border-accent/10 hover:border-accent/40 transition-all group">
              <ShieldCheck class="w-10 h-10 text-accent mb-6" />
              <h3 class="font-black text-2xl mb-4 text-accent">Perfil com Rosto</h3>
              <ul class="space-y-3 text-muted-foreground">
                <li class="flex items-center gap-2">• Gera muito mais confiança</li>
                <li class="flex items-center gap-2">• Taxa de conversão maior</li>
                <li class="flex items-center gap-2">• Cria autoridade real</li>
              </ul>
            </div>
          </div>
          <div class="bg-brand-gradient p-6 rounded-2xl text-center shadow-xl">
            <p class="font-black text-xl mb-0">💡 Dica de Ouro: Comece no Dark e depois apareça para escalar!</p>
          </div>
        </div>
      `
    }
  } else if (id === "m7" || id === "7") {
    const productIdeas = ["Como fazer a primeira venda", "Como crescer no Instagram", "Como criar vídeos virais", "Mentalidade para ganhar dinheiro", "Como sair do zero no digital", "Como vender sem aparecer", "Como criar renda extra", "Como usar o TikTok pra vender", "Como criar um produto digital", "Como vender como afiliado", "Como fazer conteúdo viral", "Como ganhar seguidores", "Como usar WhatsApp pra vender", "Como montar funil simples", "Como parar de procrastinar", "Como criar disciplina", "Como fazer dinheiro com celular", "Como editar vídeos simples", "Como criar perfil do zero", "Como ganhar dinheiro todos os dias"];
    displayLesson = {
      id: "m7",
      title: "🧠 Produtos Lucrativos",
      moduleId: "7",
      content: `
        <div class="space-y-8">
          <div class="flex items-center gap-3 p-4 bg-accent/10 border border-accent/20 rounded-2xl">
            <div class="w-10 h-10 rounded-full bg-accent flex items-center justify-center shadow-lg shadow-accent/20 text-background">
              <Lightbulb class="w-6 h-6" />
            </div>
            <p class="text-white font-bold text-lg mb-0">Você pode criar esses produtos:</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${productIdeas.map((item, idx) => `
              <div class="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl hover:border-accent/40 transition-all group">
                <div class="w-10 h-10 rounded-lg bg-accent/20 text-accent flex items-center justify-center font-black text-sm shrink-0">
                  ${idx + 1}
                </div>
                <span class="font-medium text-muted-foreground group-hover:text-white">${item}</span>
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
      content: `<h1>Em breve</h1><p>Estamos preparando o melhor conteúdo para você.</p>`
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
          <h1 className="text-4xl sm:text-6xl font-black font-headline mb-12 leading-tight tracking-tighter">
            {displayLesson.title}
          </h1>

          <div 
            className="lesson-content prose prose-invert prose-purple max-w-none text-muted-foreground text-lg"
            dangerouslySetInnerHTML={{ __html: displayLesson.content }}
          />

          <div className="mt-24 pt-12 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-8">
            <div className="text-center sm:text-left">
              <h3 className="text-2xl font-black font-headline mb-2 uppercase tracking-tight">Ficou com dúvida?</h3>
              <p className="text-muted-foreground">Fale agora com o suporte no WhatsApp.</p>
            </div>
            <WhatsappButton />
          </div>
        </div>
      </main>

      <div className="fixed bottom-6 right-6 sm:hidden z-30">
        <AIChatDrawer lessonContent={displayLesson.content} trigger={<Button size="lg" className="rounded-full shadow-2xl h-16 w-16 bg-brand-gradient border-none"><Sparkles className="w-8 h-8" /></Button>} />
      </div>
    </div>
  )
}
