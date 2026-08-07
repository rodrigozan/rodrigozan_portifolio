# PRD — Portfólio Rodrigo Zan (rodrigozan)

**Versão:** 1.0
**Data:** 2026-08-07
**Autor:** Rodrigo Alves (com apoio de Claude Code)
**Status:** Rascunho para validação

---

## 1. Visão Geral

Site de portfólio pessoal para Rodrigo Zan — desenvolvedor, músico e criador de ficção especulativa. O site deve funcionar como vitrine técnica e narrativa: mostrar capacidade de execução (projetos como Phanter AI, Griots Vision, SemeSmart, Athos Management) e, ao mesmo tempo, comunicar identidade autoral (música + ficção especulativa) sem que as duas frentes se atropelem.

Referência direta de estrutura e linguagem de interação: **alche.studio** (estúdio criativo japonês) — adotamos os padrões que funcionam (cases com resultado em destaque, produto próprio como sub-marca, frase-manifesto em tela cheia, bilíngue nativo) e evitamos os erros identificados na análise (tempo de carregamento alto, ferramentas de debug expostas em produção, conteúdo crítico preso em WebGL sem fallback textual).

## 2. Objetivos

| Objetivo | Métrica de sucesso |
|---|---|
| Comunicar autoridade técnica | Visitante entende em <10s o que Rodrigo faz e quais projetos liderou |
| Gerar oportunidades (trabalho, parcerias, colaborações) | CTA de contato visível em toda seção-chave; taxa de clique em contato |
| Não sacrificar performance por estética | LCP < 2.5s, TTI < 3.5s em 4G médio |
| Ser acessível | Conteúdo crítico (nome, tagline, CTAs, textos de case) sempre presente como texto real no DOM, nunca só em canvas/WebGL |
| Ter identidade autoral própria | Seção de música/ficção especulativa com peso visual equivalente ao portfólio técnico, não tratada como rodapé |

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

### Fora do escopo (v1)
- CMS/admin para editar conteúdo sem deploy
- Blog completo (pode virar v2)
- Loja/monetização direta
- Multilíngue além de PT/EN
- Animações 3D pesadas equivalentes ao nível Alche (WebGL customizado com shaders) — avaliar como v2 se performance permitir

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

### 5.4 Sub-marca em destaque
- **Athos Management** recebe item de navegação próprio e seção dedicada, tratado como marca dentro do site, não como item de lista.

### 5.5 About
- Bio, trajetória, dados relevantes (não repetir literalmente o texto do Hero/Manifesto — evitar redundância, problema identificado na Alche)

### 5.6 Música / Ficção Especulativa
- Seção própria com identidade visual diferenciada (pode ter paleta ou textura distinta do resto do site, sinalizando "outro modo" sem quebrar a coerência geral)
- Links para obras/faixas/publicações

### 5.7 Contato
- CTA presente em Hero, final de Works e footer
- Canal definido (a decidir: formulário nativo, mailto, link externo tipo Notion/Calendly)

### 5.8 Navegação e Footer
- Nav fixo enxuto (inspirado na Alche): Home / Works / [Sub-marca] / About / Música / Contato
- Footer com redes sociais e links institucionais

## 6. Requisitos Não-Funcionais

- **Performance**: LCP < 2.5s, sem telas de transição bloqueantes acima de ~1s; qualquer transição de página deve ser "skippable" (clique/scroll interrompe)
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
- **Deploy**: a decidir (Vercel/Netlify são os candidatos naturais para Vite)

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
| Copy definitivo (tagline, manifesto, bios) | **Pendente — a ser escrito na Fase de Conteúdo** |
| Canal de contato (formulário vs. link externo) | **Pendente** |
| Nível de investimento em 3D/WebGL | **Pendente — depende de orçamento de tempo e hardware alvo** |
| Biblioteca de estilo (Tailwind vs. CSS Modules vs. outro) | **Pendente — recomendação: Tailwind** |

## 10. Critérios de Aceite (Definition of Done da v1)

- [ ] Todas as seções do escopo implementadas e navegáveis
- [ ] LCP < 2.5s em teste de rede 4G simulada
- [ ] Nenhuma ferramenta de debug visível em build de produção
- [ ] Texto crítico auditável por leitor de tela (teste manual com VoiceOver/NVDA ou axe DevTools)
- [ ] Responsivo em mobile, tablet, desktop
- [ ] Meta tags e Open Graph configurados
- [ ] Deploy funcional em ambiente de produção com domínio próprio
