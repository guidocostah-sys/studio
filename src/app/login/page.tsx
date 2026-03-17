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
import { LogIn, Lock, Mail, Sparkles, UserPlus, Loader2 } from "lucide-react"

export default function LoginPage() {
  const [email, setEmail] = useState("guidocostah@gmail.com")
  const [password, setPassword] = useState("guido.digital")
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
        message = "Usuário não encontrado. Se você é novo, clique em 'Cadastre-se agora'."
      } else if (error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        message = "Credenciais incorretas. Verifique seu e-mail e senha."
      } else if (error.code === 'auth/invalid-email') {
        message = "O formato do e-mail é inválido."
      } else if (error.code === 'auth/email-already-in-use') {
        message = "Este e-mail já está sendo usado. Tente fazer login."
      } else if (error.code === 'auth/weak-password') {
        message = "A senha deve ter pelo menos 6 caracteres."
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
    <div className="flex items-center justify-center min-h-screen p-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background">
      <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="p-3 mb-4 rounded-2xl bg-primary text-accent-foreground">
            <Sparkles className="w-8 h-8 text-accent" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white font-headline">Mentalidade Digital</h1>
          <p className="text-muted-foreground">Do Zero à Primeira Venda</p>
        </div>

        <Card className="border-white/10 glass-card">
          <CardHeader>
            <CardTitle className="text-xl font-headline">
              {isSignUp ? "Criar Nova Conta" : "Acessar Plataforma"}
            </CardTitle>
            <CardDescription>
              {isSignUp ? "Preencha os campos para se registrar" : "Insira seus dados para entrar na sua área de membros"}
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleAuth}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="exemplo@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 bg-background/50 border-white/10"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 bg-background/50 border-white/10"
                    required
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold" disabled={loading}>
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                ) : isSignUp ? (
                  <UserPlus className="w-4 h-4 mr-2" />
                ) : (
                  <LogIn className="w-4 h-4 mr-2" />
                )}
                {isSignUp ? "Registrar Agora" : "Entrar na Aula"}
              </Button>
              
              <Button 
                type="button" 
                variant="ghost" 
                className="w-full text-muted-foreground hover:text-white"
                onClick={() => setIsSignUp(!isSignUp)}
              >
                {isSignUp ? "Já tem uma conta? Faça login" : "Não tem conta? Cadastre-se agora"}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  )
}
