# Central de Links e Informações — PPGSMI · NinMaHub (UFN)

Portal institucional de acesso rápido para docentes e discentes do **Programa de Pós-Graduação em Saúde Materno Infantil (PPGSMI)** e do **NinMaHub — Núcleo de Inovação Materno Infantil** da **Universidade Franciscana (UFN)**.

## Recursos incluídos

- **Destaque principal:** Sistema de Templates PTT (`https://template-ptt.app.ufn.edu.br/`)
- **Todos os links do Linktree oficial + LinkedIn:** Google Drive do PPGSMI, Marca PPGSMI, Ferramentas de IA, Instagram, YouTube, Facebook e LinkedIn
- **Página oficial UFN & Secretaria Stricto Sensu:** endereço, horário, e-mail e WhatsApp
- **Praticidade:** busca instantânea (sem distinção de acentos), filtros por categoria, cópia rápida de cada link com um clique e botão de compartilhamento
- **Identidade visual unificada:** cores e logotipos oficiais do PPGSMI, NinMaHub e UFN
- **Instalável como aplicativo (PWA):** Service Worker, ícones próprios (192px, 512px, maskable e Apple Touch 180px), instalação nativa no Android/Chrome e guia rápido para iOS Safari
- **Zero dependências externas de build:** HTML, CSS e JavaScript puros para carregamento instantâneo e deploy direto na Vercel

## Como atualizar os links

Edite apenas o arquivo `data/links.js`. Cada seção e link segue o padrão:

```js
{
  id: "meu-novo-link",
  title: "Título do Link",
  description: "Descrição breve para alunos e professores.",
  url: "https://exemplo.ufn.edu.br/",
  domain: "exemplo.ufn.edu.br",
  icon: "folder", // folder | brand | sparkles | university | instagram | youtube | facebook | linkedin
  accent: "teal", // rose | teal | purple | amber
  keywords: ["palavra-chave"]
}
```

## Como publicar na Vercel

### Opção 1 — Via GitHub + Vercel (recomendado)
1. Envie esta pasta para um repositório no GitHub.
2. Acesse [vercel.com/new](https://vercel.com/new), selecione o repositório e clique em **Deploy** (não é necessário configurar comando de build).
3. A cada atualização em `data/links.js`, a Vercel publica a nova versão automaticamente em segundos.

### Opção 2 — Via Vercel CLI
```bash
npx vercel --prod
```
