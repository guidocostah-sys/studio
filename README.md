# 🚀 Manual de Publicação: Mentalidade Digital

Siga este guia passo a passo para colocar seu treinamento online de forma profissional e gratuita.

## 📦 Passo 1: Criar o Repositório no GitHub
1. Acesse [github.com](https://github.com) e entre na sua conta.
2. Clique no botão verde **"New"** (Novo) no canto superior esquerdo.
3. Em **Repository name**, coloque um nome (ex: `meu-treinamento-digital`).
4. Deixe como **Public** (Público).
5. **MUITO IMPORTANTE:** Não marque nenhuma caixa (README, .gitignore ou Licença). O repositório deve ser criado **totalmente vazio**.
6. Clique em **"Create repository"**.

## 💻 Passo 2: Enviar o Código (Terminal)
Abra o **Terminal** aqui embaixo no editor e cole estes comandos, um por um, apertando Enter após cada um:

1. Inicializar o sistema de arquivos:
   ```bash
   git init
   ```
2. Preparar todos os arquivos:
   ```bash
   git add .
   ```
3. Salvar a versão atual:
   ```bash
   git commit -m "Primeira versão profissional"
   ```
4. Definir o canal principal:
   ```bash
   git branch -M main
   ```
5. Conectar ao seu GitHub (**ATENÇÃO: Troque o link abaixo pelo link que aparece na página do seu repositório no GitHub**):
   ```bash
   git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
   ```
6. Enviar para o mundo:
   ```bash
   git push -u origin main
   ```

## 🌐 Passo 3: Conectar ao Netlify
1. Vá para [netlify.com](https://app.netlify.com) e crie uma conta usando seu **GitHub**.
2. Clique em **"Add new site"** -> **"Import an existing project"**.
3. Selecione **GitHub** e autorize.
4. Escolha o repositório que você acabou de criar.
5. O Netlify vai identificar que seu app é **Next.js** automaticamente.
6. Clique em **"Deploy"**.

Em cerca de 2 minutos, o Netlify vai te dar um link (ex: `meu-app.netlify.app`) e seu treinamento estará funcionando para todos os seus alunos!
