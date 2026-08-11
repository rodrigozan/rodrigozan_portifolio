# PRD — Portfólio Rodrigo Zan (rodrigozan)

**Versão:** 1.0
**Data:** 2026-08-07
**Autor:** Rodrigo Alves (com apoio de Claude Code)
**Status:** Rascunho para validação

---

## 1. Visão Geral

Site de portfólio pessoal para Rodrigo Zan — desenvolvedor, músico e criador de ficção especulativa. O site deve funcionar como vitrine técnica e narrativa: mostrar capacidade de execução (projetos como Phanter AI, Griots Vision, SemeSmart, Athos Management) e, ao mesmo tempo, comunicar identidade autoral (música + ficção especulativa) sem que as duas frentes se atropelem.

Referência direta de estrutura e linguagem de interação: **alche.studio** (estúdio criativo japonês) — adotamos os padrões que funcionam (cases com resultado em destaque, produto próprio como sub-marca, frase-manifesto em tela cheia, bilíngue nativo) e evitamos os erros identificados na análise (tempo de carregamento alto, ferramentas de debug expostas em produção, conteúdo crítico preso em WebGL sem fallback textual).

### 1.1 Fonte de conteúdo real

O arquivo `portifolio_modelo.html` (raiz do repo) é um protótipo estático com o **conteúdo real** extraído do LinkedIn e do GitHub de Rodrigo Zandonadi, e deve ser usado como fonte de verdade para o copy e os dados das seções técnicas da v1 — não apenas como referência visual. As seções de música (Rod Lofi) e escrita/ficção especulativa presentes nesse modelo ficam **fora do escopo** desta análise de conteúdo e não devem ser copiadas.

Conteúdo a reaproveitar do modelo:
- **Identidade/Hero**: nome "Rodrigo Zandonadi", título "Full Stack Developer — São José dos Campos, BR", tagline "constrói sistemas com ritmo", tags de stack em destaque (React, Node.js, Angular/Ionic, C#/ASP, MongoDB·SQL, Kotlin)
- **About**: formação (Marketing + Análise e Desenvolvimento de Sistemas), stacks de atuação (Node.js/C#/PHP no backend, React/Angular/Vue no front, Kotlin mobile), menção à Phanter AI como marca própria; números reais — 209 repositórios públicos no GitHub, 478 contribuições no último ano, nível "Programador Web V" na ACTi
- **Stack**: listas por categoria — Frontend (React.js, Angular, Vue/Nuxt, Ionic), Backend (Node.js/Express, C#/ASP.NET MVC, PHP, TypeScript), Dados (MongoDB, SQL Server, Stored Procedures, WordPress/WP-CLI), Mobile & Outros (Kotlin/Gradle, Java, Git, Google Ads)
- **Works/Projetos** (para popular `works.json`): `minhahoraagora` (Kotlin), `wp-i-am-writer` (PHP), `wakandaforeverbank` (Java), `writers_platform_nuxt_v1` (Vue), `whatsapp_api_whapi` (TypeScript), `barcode_reader` (TypeScript) — com as descrições já escritas no modelo
- **Trajetória (LinkedIn)**: Programador Web V na ACTi Tecnologia e Sistemas de Informação (out/2025–atual), Programador Web III na ACTi (jun/2024–out/2025), Desenvolvedor Full Stack na dbsnOOp (abr/2023–dez/2023), Desenvolvedor Pleno I na G4F Soluções Corporativas (nov/2021–set/2022)
- **Contato**: links diretos para GitHub (github.com/rodrigozan) e LinkedIn (linkedin.com/in/rodrigozandonadi)

## 2. Objetivos

| Objetivo | Métrica de sucesso |
|---|---|
| Comunicar autoridade técnica | Visitante entende em <10s o que Rodrigo faz e quais projetos liderou |
| Gerar oportunidades (trabalho, parcerias, colaborações) | CTA de contato visível em toda seção-chave; taxa de clique em contato |
| Não sacrificar performance por estética | LCP < 2.5s, TTI < 3.5s em 4G médio |
| Ser acessível | Conteúdo crítico (nome, tagline, CTAs, textos de case) sempre presente como texto real no DOM, nunca só em canvas/WebGL |
| Ter identidade autoral própria | Seção de música/ficção especulativa com peso visual equivalente ao portfólio técnico, não tratada como rodapé |
| Ser legível por agentes de IA (AEO) | Um agente/LLM (recrutador rodando o site num agente, crawler de busca por IA) consegue responder corretamente sobre stack, projetos e disponibilidade a partir do endpoint MCP, `llms.txt` ou `/resume.txt` |

## 3. Público-alvo

- **Recrutadores / clientes técnicos**: querem entender rápido stack, projetos, resultados. Pouca paciência para animação sem função.
- **Parceiros de produto/negócio**: interessados nos produtos próprios (Phanter AI, Griots Vision, SemeSmart, Athos Management) como iniciativas, não só como "projetos de portfólio".
- **Público criativo/fãs**: interessados na frente de música e ficção especulativa — chegam por outro canal (redes sociais, não busca de emprego).

Esses três públicos coexistem no mesmo site, então a navegação precisa deixar claro desde o Hero qual caminho seguir.

## 4. Escopo

### Dentro do escopo (v1)
- Hero com tagline forte + indicação clara das duas frentes (técnica / autoral)
- Seção Manifesto (frase de efeito em tela cheia, respiro de scroll)
- Seção Works/Projetos — grid com tags/filtro, cada case liderando com resultado, não com stack
- Uma sub-marca em destaque (produto próprio escolhido) com seção e navegação dedicada
- Seção About (bio, trajetória, valores)
- Seção Música/Ficção Especulativa (identidade autoral)
- Contato (formulário ou link direto — a definir)
- Bilíngue PT/EN (apresentação simultânea ou toggle — decisão em aberto, ver Riscos)
- Motion/3D leve a moderado, sempre com fallback de conteúdo em texto real
- SEO básico (meta tags, OG tags, sitemap)
- Cena 3D completa em Three.js/WebGL (prisma com shader custom, preloader com scramble text, scroll-pin via GSAP ScrollTrigger, coverflow de Works com glitch/RGB-split) replicando a experiência de alche.studio — decisão tomada em 2026-08-10 (ver seção 9), com fallback textual/DOM completo e gating de qualquer debug UI atrás de `import.meta.env.DEV`
- MCP endpoint + AEO (Agent Experience Optimization) — ver seção 5.9

### Fora do escopo (v1)
- CMS/admin para editar conteúdo sem deploy
- Blog completo (pode virar v2)
- Loja/monetização direta
- Multilíngue além de PT/EN

## 5. Requisitos Funcionais

### 5.1 Hero
- Tagline de impacto (a definir/copywriting)
- Indicação visual das duas frentes (dev/produto vs. música/ficção)
- Scroll cue
- Texto real no DOM (não apenas canvas)

### 5.2 Manifesto
- Frase-manifesto em tela cheia, tipografia grande, reveal animado ao entrar em viewport
- Funciona como pausa entre Hero e conteúdo denso

### 5.3 Works / Projetos
- Grid cronológico ou por categoria
- Cada card: imagem/thumbnail, nome, resultado em destaque (headline), tags clicáveis como taxonomia (ex: `/works?tag=ia`, `/works?tag=musica`)
- Filtro por tag
- Página de detalhe por projeto (opcional v1, pode ser modal)
- **Fonte de dados: arquivo JSON versionado no projeto** (ex: `src/data/works.json`), não hardcoded em componentes — o usuário atualiza a lista de projetos editando o JSON diretamente, sem precisar tocar em código de UI. Estrutura mínima por item: `id, nome, resultado_destaque, descricao, tags[], imagem, ano, link (opcional)`.
- **Conteúdo inicial de `works.json`**: os 6 repositórios listados em `portifolio_modelo.html` (`minhahoraagora`, `wp-i-am-writer`, `wakandaforeverbank`, `writers_platform_nuxt_v1`, `whatsapp_api_whapi`, `barcode_reader`), com as descrições já escritas no modelo — servem de ponto de partida real, não placeholder.

### 5.4 Sub-marca em destaque
- **Athos Management** recebe item de navegação próprio e seção dedicada, tratado como marca dentro do site, não como item de lista.

### 5.5 About
- Bio, trajetória, dados relevantes (não repetir literalmente o texto do Hero/Manifesto — evitar redundância, problema identificado na Alche)
- Base de conteúdo: bio e números reais de `portifolio_modelo.html` (formação, stacks de atuação, 209 repositórios públicos, 478 contribuições no último ano, nível "Programador Web V" na ACTi) — ver seção 1.1
- Trajetória profissional (timeline) deve refletir o histórico real do LinkedIn já levantado no modelo: ACTi Tecnologia (Programador Web V e III), dbsnOOp, G4F Soluções Corporativas

### 5.6 Música / Ficção Especulativa
- Seção própria com identidade visual diferenciada (pode ter paleta ou textura distinta do resto do site, sinalizando "outro modo" sem quebrar a coerência geral)
- Links para obras/faixas/publicações

### 5.7 Contato
- CTA presente em Hero, final de Works e footer
- Canal definido (a decidir: formulário nativo, mailto, link externo tipo Notion/Calendly)
- Links diretos já confirmados em `portifolio_modelo.html`: GitHub (github.com/rodrigozan) e LinkedIn (linkedin.com/in/rodrigozandonadi) — devem estar presentes independentemente do canal de contato principal escolhido

### 5.8 Navegação e Footer
- Nav fixo enxuto (inspirado na Alche): Home / Works / [Sub-marca] / About / Música / Contato
- Footer com redes sociais e links institucionais

### 5.9 MCP Endpoint + AEO (Agent Experience Optimization)
- **Objetivo**: garantir que agentes de IA (recrutador que joga o site num agente/LLM, crawler de busca por IA) consigam "ler" o portfólio corretamente, não só humanos via browser — diferencial real hoje, principalmente para vagas internacionais em empresas que já usam IA no recrutamento.
- **Endpoint MCP** (ex: `/api/mcp`): JSON-RPC sobre HTTP implementando o protocolo MCP, com 3-4 tools:
  - `get_resume` — resumo estruturado equivalente ao conteúdo da seção About (bio, stack, trajetória)
  - `get_projects` — lista de projetos, mesma fonte de dados de `works.json`
  - `check_availability` — status de disponibilidade para oportunidades (config simples, editável sem redeploy de conteúdo)
  - `get_contact` (opcional) — links diretos de contato (GitHub, LinkedIn)
- **`llms.txt`** na raiz do domínio, seguindo a convenção de llmstxt.org: texto simples listando quem é Rodrigo, stack, links principais — arquivo estático, servido diretamente pelo build (qualquer site estático suporta).
- **Middleware de detecção de user-agent de terminal** (curl/wget e afins) servindo `/resume.txt` em texto puro — resumo direto sem HTML/CSS/JS, pensado para ser lido por agentes ou copiado/colado.
- **Fonte de dados única**: as tools do MCP, o `llms.txt` e o `/resume.txt` devem reaproveitar os mesmos dados de `works.json` e do copy de About — nunca duplicar conteúdo manualmente em múltiplos lugares.
- **Dependência arquitetural**: como o projeto é hoje um scaffold Vite (SPA estática), o endpoint MCP e o middleware de user-agent exigem uma camada de backend leve (Vercel Serverless/Edge Functions, Netlify Functions, ou um pequeno servidor Node/Express separado do build do Vite) — decisão a tomar junto com a plataforma de deploy (seções 7 e 9).

## 6. Requisitos Não-Funcionais

- **Performance**: LCP < 2.5s, sem telas de transição bloqueantes acima de ~1s; qualquer transição de página deve ser "skippable" (clique/scroll interrompe). Nota (2026-08-10): a cena 3D (Three.js/WebGL) é carregada de forma lazy e não bloqueia o paint do conteúdo textual crítico, que continua sendo o elemento de LCP medido. Ainda assim, o TTI (< 3.5s) e o custo de CPU/GPU em devices de baixo desempenho ficam sob risco maior com a cena 3D completa — mitigação: device tiering/redução dinâmica de qualidade, fallback sem WebGL, e teste de campo obrigatório em hardware médio antes do DoD (seção 10) ser marcado como cumprido
- **Acessibilidade**: conteúdo textual crítico sempre no DOM; contraste mínimo AA; navegação por teclado funcional mesmo com seções 3D
- **SEO**: meta tags dinâmicas por página, Open Graph, sitemap.xml
- **Responsividade**: mobile-first ou pelo menos paridade funcional completa em mobile (a Alche não foi avaliada em mobile — não repetir a lacuna)
- **Sem ferramentas de debug em produção**: qualquer painel de ajuste (Leva/Tweakpane/dat.GUI) deve ser condicionado a `import.meta.env.DEV`
- **i18n**: estrutura de conteúdo preparada para PT/EN desde o início, mesmo que EN entre depois

## 7. Stack Técnica

- **Framework**: React 19 + Vite + TypeScript (já iniciado em `rodrigozan/`)
- **Animação/Motion**: a decidir entre Framer Motion (mais simples, React-first) e GSAP + ScrollTrigger (mais controle, usado no mercado para scrollytelling)
- **3D (se aplicável)**: `@react-three/fiber` + `@react-three/drei`, uso pontual e otimizado (não replicar o peso da Alche)
- **Estilo**: a decidir (Tailwind CSS é o caminho mais rápido dado o resto do ecossistema já usado nos outros projetos do usuário)
- **Roteamento**: React Router (se multi-página) ou scroll único de single-page (a decidir conforme estrutura de Works)
- **Deploy**: a decidir (Vercel/Netlify são os candidatos naturais para Vite) — precisa suportar backend leve (Serverless/Edge Functions) para o endpoint MCP e o middleware de user-agent (seção 5.9)
- **MCP endpoint**: Node/Express (servidor próprio) ou função serverless na plataforma de deploy escolhida (Vercel/Netlify Functions), expondo JSON-RPC sobre HTTP

## 8. Referências de Design

Baseado na análise comparativa de alche.studio (três análises cruzadas: Claude direto, Claude Web, Claude Cowork):

- Bilíngue apresentado de forma nativa, não escondido atrás de toggle
- Cases liderando com resultado/impacto, stack como informação secundária
- Produto próprio com status de navegação equivalente a uma seção institucional
- Frase-manifesto isolada como recurso de ritmo
- Tags de projeto como taxonomia cruzada/navegável
- **Evitar**: telas de transição longas, debug tools expostos, conteúdo essencial preso em WebGL sem alternativa textual, repetição de copy entre seções

## 9. Riscos e Premissas / Decisões Pendentes

| Item | Status |
|---|---|
| Qual produto vira a sub-marca em destaque | ✅ Definido: **Athos Management** |
| Fonte dos dados de Works | ✅ Definido: **JSON local editável** (`src/data/works.json`) |
| Bilíngue: apresentação simultânea PT/EN ou toggle | **Pendente** |
| Copy definitivo (tagline, manifesto, bios) | ✅ Base real disponível em `portifolio_modelo.html` (seção 1.1) — falta apenas adaptar tom/manifesto, o conteúdo factual (bio, stack, projetos, trajetória) já está levantado |
| Canal de contato (formulário vs. link externo) | **Pendente** |
| Nível de investimento em 3D/WebGL | ✅ Definido em 2026-08-10: réplica fiel de alche.studio com Three.js/WebGL custom (prisma com shader, GSAP ScrollTrigger para pin+timeline, preloader com scramble text, coverflow com glitch/RGB-split). Decisão do usuário, ciente do esforço e do risco de performance descrito na seção 6 |
| Mudança de escopo 3D (2026-08-10) | Escopo original (seção 4) excluía WebGL pesado; revisto a pedido explícito do usuário após validação por screenshots do site de referência (alche.studio). Trade-off de performance aceito e mitigado com lazy-load, fallback sem WebGL e device tiering |
| Biblioteca de estilo (Tailwind vs. CSS Modules vs. outro) | **Pendente — recomendação: Tailwind** |
| Plataforma de deploy com suporte a backend leve (para MCP endpoint) | **Pendente — precisa suportar Serverless/Edge Functions ou servidor Node/Express** |

## 10. Critérios de Aceite (Definition of Done da v1)

- [ ] Todas as seções do escopo implementadas e navegáveis
- [ ] LCP < 2.5s em teste de rede 4G simulada
- [ ] Nenhuma ferramenta de debug visível em build de produção
- [ ] Texto crítico auditável por leitor de tela (teste manual com VoiceOver/NVDA ou axe DevTools)
- [ ] Responsivo em mobile, tablet, desktop
- [ ] Meta tags e Open Graph configurados
- [ ] `llms.txt` publicado na raiz do domínio
- [ ] Endpoint MCP responde corretamente às 3-4 tools via JSON-RPC (`get_resume`, `get_projects`, `check_availability`)
- [ ] Requisição via curl/wget recebe `/resume.txt` em texto puro
- [ ] Deploy funcional em ambiente de produção com domínio próprio
