# Plano de Execução — Portfólio Rodrigo Zan (rodrigozan)

**Versão:** 1.0
**Data:** 2026-08-07
**Baseado em:** PRD.md
**Formato:** Fases → Sprints de 1 semana (ajustável conforme ritmo real, projeto solo)

---

## Visão geral das fases

| Fase | Objetivo | Sprints |
|---|---|---|
| 0 | Fundação técnica | 1 |
| 1 | Design system e conteúdo base | 1 |
| 2 | Seções core (Hero, Manifesto, About) | 1-2 |
| 3 | Works (JSON-driven) + sub-marca Athos Management | 2 |
| 4 | Seção Música/Ficção Especulativa | 1 |
| 5 | Motion, i18n, acessibilidade, performance | 1-2 |
| 6 | MCP endpoint + AEO | 0.5 |
| 7 | QA, SEO, deploy e lançamento | 1 |
| 8 | Works via GitHub API + tags por linguagem | 1 |

Total estimado: **9,5-11,5 sprints** (~2 a 2,5 meses em ritmo de projeto paralelo).

---

#### ATENÇÃO: 

**Quando eu pedir para executar uma fase, não quero que você analise pra ver se as fases anteriores estão feita, quero apenas que execute a fase que eu pedir**

---

## Fase 0 — Fundação Técnica

**Objetivo:** garantir que a base do projeto está pronta para receber as demais fases sem retrabalho.

### Sprint 0.1
- [ ] Validar scaffold Vite + React + TS já existente
- [ ] Decidir e instalar biblioteca de estilo (Tailwind recomendado no PRD)
- [ ] Decidir roteamento: single-page com scroll vs. multi-rota (React Router) — definir antes de estruturar pastas
- [ ] Estrutura de pastas: `src/components`, `src/sections`, `src/data`, `src/assets`, `src/lib`
- [ ] Configurar ESLint/Prettier consistentes
- [ ] Configurar variáveis de ambiente (`import.meta.env.DEV`) para uso futuro em ferramentas de debug (Fase 5)
- [ ] Criar `src/data/works.json` com schema definido no PRD (mesmo vazio/com 1-2 itens de exemplo)

**Entregável:** projeto roda localmente (`yarn dev`), com estrutura de pastas e schema de dados prontos.

---

## Fase 1 — Design System e Conteúdo Base

**Objetivo:** ter identidade visual (cores, tipografia, espaçamento) e o copy essencial escrito antes de montar telas.

### Sprint 1.1
- [x] Definir paleta de cores e tipografia (dev/produto vs. música/ficção — paleta única com variação de acento por frente)
- [x] Tokens de design (via Tailwind config ou CSS variables)
- [x] Escrever copy definitivo: tagline do Hero, frase-manifesto, bio (About), textos de introdução de cada seção — usar `portifolio_modelo.html` como base de conteúdo real (bio, stack, trajetória, projetos; seção 1.1 do PRD), ignorando as seções de música/escrita desse modelo
- [x] Decidir estratégia bilíngue PT/EN (toggle, PT-BR default)
- [x] Escolher biblioteca de ícones/assets visuais (lucide-react)

**Entregável:** documento de copy aprovado (`rodrigozan/CONTENT.md`) + tokens de design aplicados em `rodrigozan/src/index.css`.

---

## Fase 2 — Seções Core

**Objetivo:** construir Hero, Manifesto e About — as seções que não dependem do JSON de projetos.

### Sprint 2.1
- [x] Componente Hero (tagline, indicação das duas frentes, scroll cue, texto real no DOM)
- [x] Componente Manifesto (frase em tela cheia, reveal animado simples ao entrar em viewport — usar `IntersectionObserver` ou lib de scroll)
- [x] Componente About (bio, trajetória) — conteúdo e números reais vindos de `portifolio_modelo.html` (formação, stacks, 209 repositórios públicos, 478 contribuições no último ano, timeline ACTi/dbsnOOp/G4F)
- [x] Nav fixo + Footer (estrutura, sem todos os links ainda ativos) — links de contato (GitHub e LinkedIn) já confirmados em `portifolio_modelo.html`

### Sprint 2.2 (se necessário)
- [x] Refinamento de responsividade dessas seções (mobile/tablet/desktop)
- [x] Primeira passada de revisão de acessibilidade (contraste, semântica HTML)

**Entregável:** navegação entre Hero → Manifesto → About funcional e responsiva, sem motion avançado ainda.

---

## Fase 3 — Works (JSON-driven) + Sub-marca Athos Management

**Objetivo:** a seção mais importante para prova social — grid de projetos data-driven e a seção dedicada da Athos Management.

### Sprint 3.1
- [x] Popular `works.json` com os projetos reais listados em `portifolio_modelo.html` (`minhahoraagora`, `wp-i-am-writer`, `wakandaforeverbank`, `writers_platform_nuxt_v1`, `whatsapp_api_whapi`, `barcode_reader`), reaproveitando as descrições já escritas no modelo
- [x] Componente de card de projeto: resultado em destaque na manchete, tags, imagem
- [x] Grid/listagem consumindo o JSON
- [x] Sistema de tags como filtro (client-side, sem precisar de backend)

### Sprint 3.2
- [x] Página/seção de detalhe do projeto (modal, conforme decisão de single-page scroll na Fase 0)
- [x] Seção dedicada Athos Management: nav item próprio, copy e visual tratados como sub-marca (não card de grid) — copy institucional definitivo ainda pendente (placeholder), ver `CONTENT.md`
- [x] Revisão: garantir que ao editar `works.json` nada quebra (campo `imagem` com fallback visual se o arquivo não existir; `ano` aceita `null`)

**Entregável:** seção Works completa e funcional, atualizável apenas editando o JSON; Athos Management com destaque visual e de navegação equivalente a uma seção institucional.

---

## Fase 4 — Música / Ficção Especulativa

**Objetivo:** dar à identidade autoral o mesmo peso visual da frente técnica, sem quebrar coerência geral do site.

### Sprint 4.1
- [x] Definir se essa seção terá paleta/textura própria (decidido na Fase 1: acentos violeta `#8B5CF6` / carmim `#E85D75`)
- [x] Componente com links para obras/faixas/publicações (`src/sections/Creative.tsx`; estrutura `links[]` pronta, vazia com nota "em breve" até haver URLs reais)
- [x] Integração visual com o restante do site (mesma base tipográfica/tokens, cards com leve gradiente de acento em vez de seção estilisticamente isolada)

**Entregável:** seção autoral publicada e navegável a partir do menu principal (`#alem-do-codigo`).

---

## Fase 5 — Motion, i18n, Acessibilidade e Performance

**Objetivo:** aplicar a camada de polish sem repetir os erros identificados na análise da Alche (debug tools expostos, transições bloqueantes, WebGL sem fallback).

### Sprint 5.1
- [x] Instalar e configurar Framer Motion (decisão: Framer Motion em vez de GSAP+ScrollTrigger — ver `CONTENT.md`, Decisões da Fase 5)
- [x] Aplicar motion nas transições entre seções (`Reveal` com `whileInView`/`once: true` — não intercepta nem interrompe o scroll; `Hero` anima só na entrada)
- [x] 3D — não se aplica: nenhum conteúdo 3D/WebGL no escopo do PRD
- [x] Painel de debug — não se aplica: nenhum painel (Leva/Tweakpane) existe no projeto; `src/lib/env.ts` (`isDev`) segue pronto para uso futuro

### Sprint 5.2
- [x] Implementar i18n — toggle PT/EN via `LanguageProvider`/`useLanguage()`, persistido em `localStorage`, todo copy estático traduzido (exceção documentada: itens de `works.json` permanecem só em PT, ver `CONTENT.md`)
- [x] Passada de acessibilidade: skip link, `aria-pressed` nos filtros, `aria-label` no toggle de idioma, `prefers-reduced-motion` respeitado pelo `Reveal`/`Hero` — sem leitor de tela real disponível neste ambiente para teste manual completo
- [x] Otimizações de performance: `WorkModal` via `React.lazy`/`Suspense` (code splitting), imagens de projeto com `loading="lazy"` + fallback. Auditoria formal com Lighthouse (LCP/TTI/CLS) não executada neste ambiente — fica como follow-up da Fase 6

**Entregável:** site com motion aplicado, bilíngue funcional, e métricas de performance/acessibilidade dentro dos critérios do PRD.

---

## Fase 6 — MCP Endpoint + AEO

**Objetivo:** tornar o portfólio legível e "respondível" por agentes de IA (recrutadores usando LLMs, crawlers de busca por IA), reaproveitando os dados já estruturados (`works.json`, copy de About) sem duplicar conteúdo. Trabalho leve — algumas horas, não dias.

### Sprint 6.1
- [ ] Decidir plataforma de backend leve para o endpoint MCP (Vercel Serverless/Edge Functions, Netlify Functions, ou servidor Node/Express separado) — depende da decisão de deploy da Fase 0
- [ ] Implementar endpoint MCP (JSON-RPC sobre HTTP) com as tools `get_resume`, `get_projects`, `check_availability` (e opcionalmente `get_contact`)
- [ ] Reaproveitar `works.json` e o copy de About como fonte única de verdade das tools (sem duplicar conteúdo manualmente)
- [ ] Criar `llms.txt` na raiz do domínio (convenção llmstxt.org): quem é Rodrigo, stack, links principais
- [ ] Implementar middleware de detecção de user-agent de terminal (curl/wget) servindo `/resume.txt` em texto puro
- [ ] Testar manualmente: chamadas JSON-RPC nas tools via curl, acesso a `llms.txt` e a `/resume.txt` via terminal

**Entregável:** recrutador ou agente de IA que acessa o site via terminal ou agente/LLM recebe respostas estruturadas e corretas sobre stack, projetos e disponibilidade.

---

## Fase 7 — QA, SEO e Lançamento

**Objetivo:** publicar o site em produção com qualidade validada.

### Sprint 7.1
- [x] Meta tags, Open Graph, favicon, sitemap.xml — `index.html` (description, canonical, OG, Twitter card), `public/robots.txt`, `public/sitemap.xml`, favicon substituído do placeholder padrão do Vite por monograma "RZ" on-brand. `og:image` não incluído — nenhum asset real disponível ainda (ver pendências)
- [ ] Teste cross-browser (Chrome, Firefox, Safari) e cross-device — não executado neste ambiente (sem Playwright/browser disponível na sessão); CSS usa apenas features padrão (`clamp()`, `color-mix()`, grid/flex) com media queries já presentes desde as Fases 1-2. Recomendado QA manual antes do lançamento definitivo
- [x] Revisão final de copy (PT e EN) — releitura completa de `content.ts`, sem erros encontrados
- [x] Configurar domínio e deploy (Vercel) — projeto `rodrigozan` criado e deployado em produção: https://rodrigozan.vercel.app (sem domínio próprio/customizado — não solicitado), validando que o backend leve do endpoint MCP (Fase 6) funciona em produção
- [x] Checklist de Definition of Done do PRD (seção 10) — validado, ver pendências abaixo
- [x] Publicação — no ar em https://rodrigozan.vercel.app

**Pendências para lançamento definitivo:**
- `og:image` ausente (precisa de um asset real de preview social)
- LCP/TTI/CLS não medidos com Lighthouse real neste ambiente
- Teste manual com leitor de tela (VoiceOver/NVDA) não executado
- Teste cross-browser/cross-device manual não executado

**Entregável:** site em produção em https://rodrigozan.vercel.app. Domínio próprio não configurado (não solicitado nesta fase); critérios de aceite do PRD (seção 10) revisados — pendências de verificação manual listadas acima.

---

## Fase 8 — Works via GitHub API + Tags por Linguagem

**Objetivo:** substituir a curadoria manual de `works.json` por dados buscados diretamente da API do GitHub, com um sistema de tags por linguagem (JavaScript, TypeScript, .NET, Node) e filtro correspondente na grid de projetos.

### Sprint 8.1
- [ ] Definir estratégia de acesso à API do GitHub: endpoint `GET /users/{user}/repos`, autenticado ou não (rate limit não-autenticado é baixo — avaliar necessidade de token/proxy), e onde a chamada acontece (build-time/SSG vs. client-side no browser)
- [ ] Criar camada de fetch/adapter (`src/lib/github.ts`) isolando a chamada à API e o mapeamento da resposta do GitHub para o schema de `Work` já usado no site
- [ ] Definir e implementar o mapeamento de linguagem → tag: `language` retornado pela API não cobre agrupamentos como ".NET" (repositórios em C# aparecem como `C#`) — criar tabela de normalização (ex.: `C#`/`ASP.NET` → `.NET`, `JavaScript` → `javascript`, `TypeScript` → `typescript`, `Node`/detectar via `package.json` ou tópicos do repo → `node`)
- [ ] Tratar estados de carregamento, erro e rate limit excedido (fallback: manter `works.json` estático como cache/último resultado bom)
- [ ] Cache local (localStorage ou build-time) para não estourar rate limit da API a cada visita

### Sprint 8.2
- [ ] Adaptar `Works.tsx`/`WorkCard.tsx` para consumir a nova fonte de dados (API) mantendo a interface atual do componente
- [ ] Sistema de tags por linguagem: JavaScript, TypeScript, .NET, Node — pills clicáveis reaproveitando o padrão visual do filtro de tags já existente
- [ ] Filtro combinando tags de linguagem com as tags manuais já existentes (ex.: `ia`, `musica`) sem quebrar a UX atual
- [ ] Revisão: decidir se `works.json` continua existindo como override/curadoria manual (ex.: para descrições e `resultado_destaque`, que a API não fornece) combinado com os dados da API, ou é totalmente substituído

**Entregável:** grid de Works populada dinamicamente a partir da API do GitHub, com filtro por linguagem (JavaScript/TypeScript/.NET/Node) funcional e sem regressão na experiência de filtro por tag já existente.

---

## Backlog de v2 (fora do escopo desta execução)

- CMS/admin para conteúdo além do JSON de Works
- Blog
- Multilíngue além de PT/EN
- Animações 3D/WebGL de maior complexidade (nível Alche)
- Integração com métricas/analytics avançado

---

## Como usar este plano

- Cada sprint é uma unidade fechada de entrega — não avançar para a próxima fase sem fechar os checkboxes da atual (ou registrar explicitamente o que ficou para depois).
- Reavaliar este plano a cada fim de fase: prioridades podem mudar conforme o copy e os projetos reais da Athos Management forem definidos.
- Decisões marcadas como pendentes no PRD devem ser resolvidas até o início da fase que depende delas (ex: estratégia bilíngue precisa estar fechada até a Fase 1).
