# HemaQuiz 🔬

HemaQuiz é uma aplicação educacional focada no treinamento prático de identificação morfológica de células sanguíneas. 

Utilizando o método de **active recall** (recolhimento ativo), o aplicativo exige que o usuário digite o nome da célula visualizada na lâmina, o que promove uma memorização muito mais eficaz do que questões de múltipla escolha.

## ✨ Funcionalidades

- **Mecânica de Active Recall:** Input de texto livre sem dicas visuais.
- **Validador Inteligente:** O motor de correção ignora acentuação, maiúsculas/minúsculas, espaços extras, e entende quantidades e plurais (ex: aceita "2 segmentados" e "segmentado e linfócito").
- **Zoom de Imagem:** Suporte a movimento de pinça (pinch-to-zoom) para análise detalhada da morfologia celular.
- **PWA (Progressive Web App):** Instalável no celular e computador, funcionando perfeitamente de forma offline.
- **Área de Administração:** Interface in-app para cadastro de novas lâminas diretamente pelo celular, salvando os dados no dispositivo (`localStorage`).
- **Design System Premium:** Interface fluida em modo escuro (Dark Mode) com glassmorphism.

## 🛠️ Tecnologias

- **Frontend:** React + Vite
- **Estilização:** Vanilla CSS (Variáveis CSS, animações customizadas)
- **Gestos:** `react-zoom-pan-pinch`
- **PWA:** `vite-plugin-pwa`

## 🚀 Como rodar localmente

Certifique-se de ter o Node.js instalado.

1. Clone o repositório:
```bash
git clone https://github.com/Suypper/hemaquiz.git
```

2. Acesse a pasta do projeto:
```bash
cd hemaquiz
```

3. Instale as dependências:
```bash
npm install --legacy-peer-deps
```

4. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

Acesse `http://localhost:5173` no seu navegador.

## 📱 Deploy na Vercel

O projeto está configurado para deploy contínuo via Vercel. Lembre-se de manter o arquivo `.npmrc` com `legacy-peer-deps=true` para evitar conflitos de versão do Vite com o plugin PWA durante o processo de build da plataforma.
