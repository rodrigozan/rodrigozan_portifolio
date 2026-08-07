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

Total estimado: **8,5-10,5 sprints** (~2 a 2,5 meses em ritmo de projeto paralelo).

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
- [ ] Definir paleta de cores e tipografia (dev/produto vs. música/ficção — decidir se são paletas distintas por seção ou uma paleta única com variações)
- [ ] Tokens de design (via Tailwind config ou CSS variables)
- [ ] Escrever copy definitivo: tagline do Hero, frase-manifesto, bio (About), textos de introdução de cada seção — usar `portifolio_modelo.html` como base de conteúdo real (bio, stack, trajetória, projetos; seção 1.1 do PRD), ignorando as seções de música/escrita desse modelo
- [ ] Decidir estratégia bilíngue PT/EN (simultâneo vs. toggle — pendência do PRD)
- [ ] Escolher biblioteca de ícones/assets visuais

**Entregável:** documento de copy aprovado + tokens de design aplicáveis nos componentes.

---

## Fase 2 — Seções Core

**Objetivo:** construir Hero, Manifesto e About — as seções que não dependem do JSON de projetos.

### Sprint 2.1
- [ ] Componente Hero (tagline, indicação das duas frentes, scroll cue, texto real no DOM)
- [ ] Componente Manifesto (frase em tela cheia, reveal animado simples ao entrar em viewport — usar `IntersectionObserver` ou lib de scroll)
- [ ] Componente About (bio, trajetória) — conteúdo e números reais vindos de `portifolio_modelo.html` (formação, stacks, 209 repositórios públicos, 478 contribuições no último ano, timeline ACTi/dbsnOOp/G4F)
- [ ] Nav fixo + Footer (estrutura, sem todos os links ainda ativos) — links de contato (GitHub e LinkedIn) já confirmados em `portifolio_modelo.html`

### Sprint 2.2 (se necessário)
- [ ] Refinamento de responsividade dessas seções (mobile/tablet/desktop)
- [ ] Primeira passada de revisão de acessibilidade (contraste, semântica HTML)

**Entregável:** navegação entre Hero → Manifesto → About funcional e responsiva, sem motion avançado ainda.

---

## Fase 3 — Works (JSON-driven) + Sub-marca Athos Management

**Objetivo:** a seção mais importante para prova social — grid de projetos data-driven e a seção dedicada da Athos Management.

### Sprint 3.1
- [ ] Popular `works.json` com os projetos reais listados em `portifolio_modelo.html` (`minhahoraagora`, `wp-i-am-writer`, `wakandaforeverbank`, `writers_platform_nuxt_v1`, `whatsapp_api_whapi`, `barcode_reader`), reaproveitando as descrições já escritas no modelo
- [ ] Componente de card de projeto: resultado em destaque na manchete, tags, imagem
- [ ] Grid/listagem consumindo o JSON
- [ ] Sistema de tags como filtro (client-side, sem precisar de backend)

### Sprint 3.2
- [ ] Página/seção de detalhe do projeto (modal ou rota própria — decisão conforme Fase 0)
- [ ] Seção dedicada Athos Management: nav item próprio, copy e visual tratados como sub-marca (não card de grid)
- [ ] Revisão: garantir que ao editar `works.json` nada quebra (validar schema, tratar campos opcionais)

**Entregável:** seção Works completa e funcional, atualizável apenas editando o JSON; Athos Management com destaque visual e de navegação equivalente a uma seção institucional.

---

## Fase 4 — Música / Ficção Especulativa

**Objetivo:** dar à identidade autoral o mesmo peso visual da frente técnica, sem quebrar coerência geral do site.

### Sprint 4.1
- [ ] Definir se essa seção terá paleta/textura própria (decisão de design)
- [ ] Componente com links para obras/faixas/publicações
- [ ] Integração visual com o restante do site (transição de uma seção pra outra sem parecer "site dentro do site")

**Entregável:** seção autoral publicada e navegável a partir do menu principal.

---

## Fase 5 — Motion, i18n, Acessibilidade e Performance

**Objetivo:** aplicar a camada de polish sem repetir os erros identificados na análise da Alche (debug tools expostos, transições bloqueantes, WebGL sem fallback).

### Sprint 5.1
- [ ] Instalar e configurar Framer Motion e/ou GSAP + ScrollTrigger (decisão tomada na Fase 0/PRD)
- [ ] Aplicar motion nas transições entre seções (com opção de "skip"/interrupção por scroll ou clique)
- [ ] Se houver 3D: implementar com `@react-three/fiber`, isolado e lazy-loaded, nunca bloqueando o LCP
- [ ] Garantir que qualquer painel de debug (Leva/Tweakpane) só carregue em `import.meta.env.DEV`

### Sprint 5.2
- [ ] Implementar i18n (estrutura de conteúdo PT/EN conforme decisão da Fase 1)
- [ ] Auditoria de acessibilidade (axe DevTools + teste manual com leitor de tela)
- [ ] Auditoria de performance (Lighthouse: LCP, TTI, CLS) e otimizações (lazy loading de imagens, code splitting)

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
- [ ] Meta tags, Open Graph, favicon, sitemap.xml
- [ ] Teste cross-browser (Chrome, Firefox, Safari) e cross-device
- [ ] Revisão final de copy (PT e EN)
- [ ] Configurar domínio e deploy (Vercel/Netlify — decisão da Fase 0), validando que o backend leve do endpoint MCP (Fase 6) funciona em produção
- [ ] Checklist de Definition of Done do PRD (seção 10) — validar item a item
- [ ] Publicação

**Entregável:** site em produção, com domínio próprio, passando em todos os critérios de aceite do PRD.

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
