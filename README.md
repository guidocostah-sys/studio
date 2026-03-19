# 📱 Manual de Publicação (Versão Celular)

Como você está usando o celular, vamos usar o **Terminal** que já está aberto aqui embaixo no seu editor. É a forma mais rápida de enviar as novas mudanças.

## 📤 Passo 1: Enviar Novas Atualizações (Sincronizar)
Sempre que você fizer uma mudança e quiser que ela apareça no seu site, abra o **Terminal** aqui embaixo e digite (ou cole) estes 3 comandos, um por um:

1. `git add .`
   *(Isso prepara todos os arquivos que você mudou)*

2. `git commit -m "Novas melhorias no curso"`
   *(Isso cria um "pacote" com as suas mudanças)*

3. `git push`
   *(Isso envia o pacote direto para o seu GitHub)*

---

## 🌐 Passo 2: Publicar no Netlify (Apenas na primeira vez)
Se você ainda não conectou o Netlify:
1. Acesse [netlify.com](https://www.netlify.com) e entre com sua conta do GitHub.
2. Clique em **"Add new site"** -> **"Import an existing project"**.
3. Selecione **GitHub**.
4. Escolha o seu repositório (ex: `meu-curso-digital`).
5. O Netlify vai ler o seu projeto e publicar sozinho.

**Dica Extra:** Depois que o Netlify estiver conectado, toda vez que você fizer o **Passo 1** (git push), o seu site na internet vai se atualizar sozinho em alguns segundos!

## 🚀 Como instalar no Celular (PWA)
Quando o site estiver no ar pelo link do Netlify:
- **No Android:** Clique nos "3 pontinhos" do Chrome e escolha **"Instalar aplicativo"**.
- **No iPhone:** Clique no ícone de "Compartilhar" e escolha **"Adicionar à Tela de Início"**.

O seu curso vai virar um aplicativo com ícone na tela do seu celular!
