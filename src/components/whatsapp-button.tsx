"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

export function WhatsappButton() {
  const WHATSAPP_NUMBER = "5586995111923" // Updated with user's number and Brazil country code (55)
  const TEXT = "Olá! Gostaria de tirar uma dúvida sobre a aula do curso Mindset Course."
  
  const handleWhatsapp = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(TEXT)}`
    window.open(url, '_blank')
  }

  return (
    <Button 
      onClick={handleWhatsapp}
      className="bg-[#25D366] hover:bg-[#128C7E] text-white font-bold h-14 px-8 rounded-2xl shadow-lg shadow-[#25D366]/20 transition-all hover:scale-105 active:scale-95"
    >
      <MessageCircle className="w-6 h-6 mr-3 fill-current" />
      Falar com Instrutor
    </Button>
  )
}
