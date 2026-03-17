
"use client"

import { useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { useUser, useDoc, useMemoFirebase, useFirestore } from "@/firebase"
import { doc } from "firebase/firestore"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Sparkles, BookOpen, Loader2, Repeat, Layout, CheckCircle } from "lucide-react"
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

  // Map lesson prefixes to module IDs for the demo
  const getModuleId = (lessonId: string) => {
    if (lessonId.startsWith('L')) return '1';
    if (lessonId.startsWith('V')) return '2';
    if (lessonId.startsWith('M')) return '3';
    if (lessonId.startsWith('D')) return '4';
    if (lessonId.startsWith('E')) return '5';
    return '1';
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

  // Enhanced fallback logic for demonstration
  let displayLesson: LessonData;

  if (lesson) {
    displayLesson = lesson;
  } else if (id === "L1") {
    displayLesson = {
      id: "L1",
      title: "O começo de tudo",
      moduleId: "1",
      content: `
        <h1>O começo de tudo</h1>
        <p className="text-xl leading-relaxed">A maioria das pessoas não falha por falta de oportunidade, mas por falta de consistência. Ganhar dinheiro na internet não é difícil. Difícil é fazer o que precisa ser feito todos os dias.</p>
        
        <div className="mt-8 p-6 rounded-2xl bg-accent/5 border border-accent/10">
          <h2 className="text-accent flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5" />
            Ponto Chave
          </h2>
          <p>O segredo do sucesso no digital não é a técnica secreta, mas a sua capacidade de manter o foco e a execução constante mesmo quando os resultados imediatos não aparecem.</p>
        </div>
      `
    }
  } else if (id === "L2") {
    displayLesson = {
      id: "L2",
      title: "O erro da maioria",
      moduleId: "1",
      content: `
        <h1>O erro da maioria</h1>
        <p className="text-xl leading-relaxed">As pessoas começam animadas, param em poucos dias e desistem antes de ter resultado. Resultado vem depois da repetição.</p>
        
        <div className="mt-8 p-6 rounded-2xl bg-destructive/5 border border-destructive/10">
          <h2 className="text-destructive flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5" />
            Atenção
          </h2>
          <p>A empolgação inicial é passageira. O que constrói impérios digitais é a disciplina de repetir o básico bem feito, mesmo nos dias em que você não está motivado.</p>
        </div>
      `
    }
  } else if (id === "L3") {
    displayLesson = {
      id: "L3",
      title: "Disciplina vence motivação",
      moduleId: "1",
      content: `
        <h1>Disciplina vence motivação</h1>
        <p className="text-xl leading-relaxed">Motivação acaba. Disciplina continua. Se você depender de motivação, você vai parar. Se você criar rotina, você cresce.</p>
        
        <div className="mt-8 p-6 rounded-2xl bg-primary/10 border border-primary/20">
          <h2 className="text-primary flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5" />
            Regra de Ouro
          </h2>
          <p>A motivação é o que te faz começar, mas a disciplina é o que te mantém no caminho. Transforme suas ações em hábitos automáticos para alcançar o topo.</p>
        </div>
      `
    }
  } else if (id === "V1") {
    displayLesson = {
      id: "V1",
      title: "O segredo dos vídeos virais",
      moduleId: "2",
      content: `
        <h1>O segredo dos vídeos virais</h1>
        <p className="text-xl leading-relaxed">Todo vídeo viral tem 3 coisas: um começo forte, retenção e uma mensagem simples.</p>
        
        <div className="mt-8 p-6 rounded-2xl bg-accent/5 border border-accent/10">
          <h2 className="text-accent flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5" />
            Os 3 Pilares
          </h2>
          <ul>
            <li><strong>Começo Forte (Hook):</strong> Você tem 3 segundos para parar o scroll.</li>
            <li><strong>Retenção:</strong> Entregue o que prometeu de forma dinâmica.</li>
            <li><strong>Mensagem Simples:</strong> Não tente falar de tudo. Foque em uma única ideia clara.</li>
          </ul>
        </div>
      `
    }
  } else if (id === "V2") {
    displayLesson = {
      id: "V2",
      title: "Estrutura do vídeo",
      moduleId: "2",
      content: `
        <h1>Estrutura do vídeo</h1>
        <p className="text-xl leading-relaxed">Use sempre: 1. Gancho nos primeiros 3 segundos. 2. Desenvolvimento. 3. Frase forte no final.</p>
        
        <div className="mt-8 space-y-4">
          <div className="p-5 rounded-xl bg-white/5 border border-white/10">
            <h3 className="text-accent font-bold mb-2">1. Gancho (0-3s)</h3>
            <p className="text-sm">Prenda a atenção imediatamente com uma pergunta, um resultado ou algo visual impactante.</p>
          </div>
          <div className="p-5 rounded-xl bg-white/5 border border-white/10">
            <h3 className="text-accent font-bold mb-2">2. Desenvolvimento</h3>
            <p className="text-sm">Entregue o valor de forma rápida. Sem enrolação. O espectador quer a solução prometida no gancho.</p>
          </div>
          <div className="p-5 rounded-xl bg-white/5 border border-white/10">
            <h3 className="text-accent font-bold mb-2">3. Frase Forte (CTA)</h3>
            <p className="text-sm">Termine com autoridade e chame para uma ação clara (curtir, comentar ou seguir).</p>
          </div>
        </div>
      `
    }
  } else if (id === "V3") {
    displayLesson = {
      id: "V3",
      title: "Frequência",
      moduleId: "2",
      content: `
        <h1>Frequência</h1>
        <p className="text-xl leading-relaxed">Quem cresce posta todos os dias. Quem posta mais, aprende mais rápido.</p>
        
        <div className="mt-8 p-6 rounded-2xl bg-accent/10 border border-accent/20">
          <h2 className="text-accent flex items-center gap-2 mb-4">
            <Repeat className="w-5 h-5" />
            Lei da Postagem
          </h2>
          <p>No digital, a quantidade precede a qualidade no início. Quanto mais você posta, mais dados você tem, e mais rápido você entende o que seu público gosta. Não espere a perfeição para postar.</p>
        </div>
      `
    }
  } else if (id === "M1") {
    displayLesson = {
      id: "M1",
      title: "Como funciona",
      moduleId: "3",
      content: `
        <h1>Como funciona</h1>
        <p className="text-xl leading-relaxed">Você cria conteúdo, atrai pessoas e converte em vendas.</p>
        
        <div className="mt-8 p-6 rounded-2xl bg-accent/5 border border-accent/10">
          <h2 className="text-accent flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5" />
            O Ciclo de Vendas
          </h2>
          <p>O processo é simples: Atrair -> Engajar -> Converter. Cada peça de conteúdo que você cria deve servir a um desses propósitos para garantir que sua audiência se transforme em clientes.</p>
        </div>
      `
    }
  } else if (id === "M2") {
    displayLesson = {
      id: "M2",
      title: "Seu produto",
      moduleId: "3",
      content: `
        <h1>Seu produto</h1>
        <p className="text-xl leading-relaxed">Você precisa de um produto simples: ebook, curso ou mentoria.</p>
        
        <div className="mt-8 p-6 rounded-2xl bg-accent/10 border border-accent/20">
          <h2 className="text-accent flex items-center gap-2 mb-4">
            <Layout className="w-5 h-5" />
            Formatos Recomendados
          </h2>
          <ul className="space-y-4">
            <li><strong>E-book:</strong> Ideal para quem quer começar com baixo custo e entregar um guia prático rápido.</li>
            <li><strong>Curso:</strong> Ótimo para quem já tem uma metodologia validada e quer escalar seu tempo.</li>
            <li><strong>Mentoria:</strong> O ticket mais alto. Envolve acompanhamento próximo e entrega um resultado acelerado.</li>
          </ul>
        </div>
      `
    }
  } else if (id === "M3") {
    displayLesson = {
      id: "M3",
      title: "Primeira venda",
      moduleId: "3",
      content: `
        <h1>Primeira venda</h1>
        <p className="text-xl leading-relaxed">Sua primeira venda vem quando você posta todos os dias, chama no direct e responde rápido.</p>
        
        <div className="mt-8 p-6 rounded-2xl bg-accent/5 border border-accent/10">
          <h2 className="text-accent flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5" />
            O Caminho da Venda
          </h2>
          <p>A constância gera confiança. O direct gera relacionamento. A velocidade na resposta gera a conversão. Não negligencie nenhum desses passos.</p>
        </div>
      `
    }
  } else if (id === "D1") {
    displayLesson = {
      id: "D1",
      title: "Como iniciar conversa",
      moduleId: "4",
      content: `
        <h1>Como iniciar conversa</h1>
        <p className="text-xl leading-relaxed">Mensagem simples: Vi que você curtiu meu vídeo. Posso te mostrar como começar?</p>
        
        <div className="mt-8 p-6 rounded-2xl bg-accent/5 border border-accent/10">
          <h2 className="text-accent flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5" />
            Abordagem Estratégica
          </h2>
          <p>Não tente vender logo de cara. O objetivo da primeira mensagem é abrir um canal de diálogo. Foque em criar uma conexão genuína baseada no interesse que a pessoa já demonstrou no seu conteúdo.</p>
        </div>
      `
    }
  } else if (id === "D2") {
    displayLesson = {
      id: "D2",
      title: "Não venda direto",
      moduleId: "4",
      content: `
        <h1>Não venda direto</h1>
        <p className="text-xl leading-relaxed">Primeiro converse, depois entenda a pessoa e só então ofereça.</p>
        
        <div className="mt-8 p-6 rounded-2xl bg-accent/10 border border-accent/20">
          <h2 className="text-accent flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5" />
            A Regra de Ouro das Vendas
          </h2>
          <p>Vender é sobre resolver problemas. Se você oferece algo antes de entender se a pessoa realmente precisa, você é um vendedor chato. Se você entende o problema e oferece a solução, você é um consultor que ajuda.</p>
        </div>
      `
    }
  } else if (id === "D3") {
    displayLesson = {
      id: "D3",
      title: "Fechamento",
      moduleId: "4",
      content: `
        <h1>Fechamento</h1>
        <p className="text-xl leading-relaxed">Se fizer sentido pra você, posso te explicar como funciona.</p>
        
        <div className="mt-8 p-6 rounded-2xl bg-accent/5 border border-accent/10">
          <h2 className="text-accent flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5" />
            A Transição Ideal
          </h2>
          <p>O fechamento não deve ser agressivo. Quando você pede permissão para explicar como seu produto funciona ("Se fizer sentido pra você..."), você coloca o prospect no controle, o que reduz drasticamente a resistência e as objeções.</p>
        </div>
      `
    }
  } else if (id === "E1") {
    displayLesson = {
      id: "E1",
      title: "Plano diário",
      moduleId: "5",
      content: `
        <h1>Plano diário</h1>
        <p className="text-xl leading-relaxed">A execução é o que separa quem tem resultados de quem apenas sonha. Siga este plano todos os dias sem falta.</p>
        
        <div className="mt-8 p-6 rounded-2xl bg-accent/5 border border-accent/10">
          <h2 className="text-accent flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5" />
            Sua Rotina de Sucesso
          </h2>
          <ul className="space-y-4">
            <li><strong>Postar 2 a 3 vídeos:</strong> Mantenha a máquina de atração de público sempre girando.</li>
            <li><strong>Responder comentários:</strong> Gere engajamento e mostre que você é uma pessoa real e acessível.</li>
            <li><strong>Chamar pessoas no direct:</strong> Proatividade é a chave. Não espere a venda bater na sua porta.</li>
          </ul>
        </div>
      `
    }
  } else if (id === "E2") {
    displayLesson = {
      id: "E2",
      title: "Consistência",
      moduleId: "5",
      content: `
        <h1>Consistência</h1>
        <p className="text-xl leading-relaxed">Você não precisa ser the best. Você precisa ser o que não para.</p>
        
        <div className="mt-8 p-6 rounded-2xl bg-accent/10 border border-accent/20">
          <h2 className="text-accent flex items-center gap-2 mb-4">
            <CheckCircle className="w-5 h-5" />
            O Diferencial Real
          </h2>
          <p>No mercado digital, a genialidade é superestimada, enquanto a persistência é subestimada. Quem vence não é quem faz o melhor vídeo uma única vez, mas quem continua postando e melhorando 1% a cada dia, sem desistir diante dos primeiros obstáculos.</p>
        </div>
      `
    }
  } else if (id === "E3") {
    displayLesson = {
      id: "E3",
      title: "Resultado",
      moduleId: "5",
      content: `
        <h1>Resultado</h1>
        <p className="text-xl leading-relaxed">Se você fizer isso por 30 dias, você aprende, melhora e vende.</p>
        
        <div className="mt-8 p-6 rounded-2xl bg-accent/5 border border-accent/10">
          <h2 className="text-accent flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5" />
            O Impacto do Tempo
          </h2>
          <p>O resultado no digital é uma curva exponencial. Nos primeiros dias, parece que nada acontece. Nos primeiros 30 dias, você ganha a base e a experiência necessária. A partir daí, o que foi plantado começa a ser colhido em forma de autoridade e vendas recorrentes.</p>
        </div>
      `
    }
  } else if (id === "E4") {
    displayLesson = {
      id: "E4",
      title: "Suporte",
      moduleId: "5",
      content: `
        <h1>Suporte</h1>
        <p className="text-xl leading-relaxed">Se precisar de ajuda, me chama no WhatsApp. Siga @guido.costah para mais conteúdo.</p>
        
        <div className="mt-8 p-6 rounded-2xl bg-accent/5 border border-accent/10">
          <h2 className="text-accent flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5" />
            Comunidade e Ajuda
          </h2>
          <p>Não caminhe sozinho. O suporte via WhatsApp está disponível para tirar suas dúvidas técnicas e estratégicas. Além disso, acompanhe as atualizações diárias no Instagram @guido.costah para manter sua mentalidade afiada.</p>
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
            <span className="hidden sm:inline">Voltar para o Módulo</span>
            <span className="sm:hidden">Voltar</span>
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
          <div className="p-1 px-3 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-wider w-fit mb-6">
            AULA {displayLesson.id.replace(/\D/g, '') || "1"}
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold font-headline mb-8 leading-tight">
            {displayLesson.title}
          </h1>

          <div 
            className="lesson-content prose prose-invert prose-purple max-w-none text-muted-foreground text-lg"
            dangerouslySetInnerHTML={{ __html: displayLesson.content }}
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

      <div className="fixed bottom-6 right-6 sm:hidden z-30">
        <AIChatDrawer lessonContent={displayLesson.content} trigger={<Button size="lg" className="rounded-full shadow-2xl h-14 w-14 bg-accent text-accent-foreground"><Sparkles className="w-6 h-6" /></Button>} />
      </div>
    </div>
  )
}
