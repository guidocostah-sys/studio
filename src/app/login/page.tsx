"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth, useUser } from "@/firebase"
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { LogIn, Lock, Mail, Sparkles, UserPlus, Loader2, BookOpen } from "lucide-react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [isSignUp, setIsSignUp] = useState(false)
  const router = useRouter()
  const { toast } = useToast()
  const auth = useAuth()
  const { user, isUserLoading } = useUser()

  useEffect(() => {
    if (!isUserLoading && user) {
      router.push("/dashboard")
    }
  }, [user, isUserLoading, router])

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    if (loading) return
    
    setLoading(true)
    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password)
        toast({
          title: "Conta criada!",
          description: "Bem-vindo à plataforma.",
        })
      } else {
        await signInWithEmailAndPassword(auth, email, password)
      }
    } catch (error: any) {
      setLoading(false)
      let message = "Ocorreu um erro ao processar sua solicitação."
      
      if (error.code === 'auth/user-not-found') {
        message = "Usuário não encontrado."
      } else if (error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        message = "E-mail ou senha incorretos."
      }

      toast({
        variant: "destructive",
        title: isSignUp ? "Erro no cadastro" : "Erro no login",
        description: message,
      })
    }
  }

  if (isUserLoading || (user && !isUserLoading)) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Loader2 className="w-12 h-12 text-accent animate-spin" />
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background relative overflow-hidden">
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px]" />
      
      <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-8 duration-1000 relative z-10">
        <div className="flex flex-col items-center mb-10 text-center">
          <div className="w-20 h-20 bg-brand-gradient rounded-lg flex items-center justify-center shadow-2xl shadow-primary/30 mb-6 rotate-3">
            <BookOpen className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white font-headline leading-tight">
            Mentalidade Digital
          </h1>
          <p className="text-muted-foreground mt-2 font-medium">Do Zero à Primeira Venda</p>
        </div>

        <Card className="border-white/10 glass-card shadow-2xl shadow-black/40">
          <CardHeader>
            <CardTitle className="text-2xl font-black font-headline">
              {isSignUp ? "Crie sua conta" : "Bem-vindo de volta"}
            </CardTitle>
            <CardDescription className="text-base">
              Acesse as aulas exclusivas do treinamento.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleAuth}>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-bold uppercase tracking-wider text-muted-foreground">E-mail</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 h-4 w-4 text-accent" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Digite seu email"
                    autoComplete="off"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-12 bg-background/40 border-white/10 rounded-xl focus:ring-accent"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Senha</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 h-4 w-4 text-accent" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Digite sua senha"
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 h-12 bg-background/40 border-white/10 rounded-xl focus:ring-accent"
                    required
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4 pt-4 pb-8">
              <Button type="submit" className="w-full h-14 bg-brand-gradient hover:opacity-90 text-white font-black text-lg rounded-xl shadow-xl shadow-primary/20 transition-all hover:scale-[1.02]" disabled={loading}>
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                ) : isSignUp ? (
                  <UserPlus className="w-5 h-5 mr-2" />
                ) : (
                  <LogIn className="w-5 h-5 mr-2" />
                )}
                {isSignUp ? "Cadastrar Agora" : "Entrar no Treinamento"}
              </Button>
              
              <Button 
                type="button" 
                variant="ghost" 
                className="text-muted-foreground hover:text-white"
                onClick={() => setIsSignUp(!isSignUp)}
              >
                {isSignUp ? "Já tem acesso? Faça login" : "Ainda não tem conta? Cadastre-se"}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  )
}
