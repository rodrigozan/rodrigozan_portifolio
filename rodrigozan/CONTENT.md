# Copy definitivo — rodrigozan (v1)

Documento de conteúdo aprovado da Fase 1. Fonte factual: `portifolio_modelo.html`. Idioma principal: **PT-BR**.

---

## Hero

**Eyebrow:** Full Stack Developer — São José dos Campos, BR

**Tagline (H1):**
Rodrigo Zandonadi
*constrói sistemas com ritmo.*

**Lead:**
Programador Web V na ACTi Tecnologia, fundador da Phanter AI. Do backend em Node.js e .NET a interfaces em React, Angular e Ionic — com a mesma atenção a estrutura que aplico compondo lofi worship no teclado.

**Tags de stack:** React · Node.js · Angular / Ionic · C# / ASP · MongoDB · SQL · Kotlin

**Scroll cue:** SCROLL

---

## Manifesto

Frase-manifesto em tela cheia (reveal ao entrar em viewport):

> Código é estrutura. Estrutura é ritmo. Ritmo é o que sobra quando a técnica vira instinto.

---

## About

**Eyebrow:** Sobre
**Título de seção:** Duas décadas de código, uma linguagem só: resolver problemas com forma.

**Bio:**
Formado em Marketing e em Análise e Desenvolvimento de Sistemas, atuo como desenvolvedor full stack transitando entre Node.js, C# e PHP no backend, e React, Angular e Vue no front — além de projetos mobile em Kotlin.

Fora do expediente, construo a Phanter AI, minha própria marca de soluções em tecnologia, e assino produções de lofi worship e ficção especulativa afrofuturista com raízes no folclore brasileiro.

**Números em destaque:**
- 209 — repositórios públicos no GitHub
- 478 — contribuições no último ano
- V — nível atual, Programador Web, ACTi Tecnologia

---

## Stack

**Eyebrow:** Stack
**Título de seção:** Ferramentas que domino de ponta a ponta.

- **Frontend:** React.js, Angular, Vue / Nuxt, Ionic
- **Backend:** Node.js / Express, C# / ASP.NET MVC, PHP, TypeScript
- **Dados:** MongoDB, SQL Server, Stored Procedures, WordPress / WP-CLI
- **Mobile & Outros:** Kotlin / Gradle, Java, Git, Google Ads

---

## Works / Projetos

**Eyebrow:** Projetos
**Título de seção:** Do GitHub — repositórios em destaque.

(populado em `src/data/works.json` na Fase 3 — `ano` está `null` para todos os itens porque a data real de cada repositório não foi confirmada; ajustar diretamente no JSON quando houver essa informação)

1. **minhahoraagora** (Kotlin) — Aplicativo mobile de gestão de horas, desenvolvido nativamente.
2. **wp-i-am-writer** (PHP) — Transforma o WordPress em uma plataforma de escrita literária, para escritores profissionais e amadores.
3. **wakandaforeverbank** (Java) — Simulação de sistema bancário — arquitetura orientada a objetos aplicada a um caso afrofuturista.
4. **writers_platform_nuxt_v1** (Vue) — Plataforma web para escritores construída sobre Nuxt.
5. **whatsapp_api_whapi** (TypeScript) — Integração de automação de mensagens via WhatsApp API.
6. **barcode_reader** (TypeScript) — Leitor de código de barras para fluxos de picking e conferência.

---

## Athos Management (sub-marca)

Seção institucional implementada em `src/sections/Athos.tsx` com copy placeholder (usuário optou por não descrever a marca ainda). Título, lead e nota estão em `content.athos` (`src/data/content.ts`) — substituir pelo copy real quando definido.

---

## Trajetória

**Eyebrow:** Trajetória
**Título de seção:** Do LinkedIn — experiência profissional.

- **Programador Web V** — ACTi Tecnologia e Sistemas de Informação · out/2025 — atual
- **Programador Web III** — ACTi Tecnologia e Sistemas de Informação · jun/2024 — out/2025
- **Desenvolvedor Full Stack** — dbsnOOp · abr/2023 — dez/2023
- **Desenvolvedor Pleno I** — G4F Soluções Corporativas · nov/2021 — set/2022

---

## Música / Ficção Especulativa

**Eyebrow:** Além do código
**Título de seção:** Duas outras linguagens que também falo fluentemente.

**Música — Rod Lofi:**
Produção de lofi worship e ambient worship em teclado e synth, com passagem por guitarra, baixo e bateria. A mesma lógica de camadas e timing que uso em arquitetura de software.

**Escrita — Ficção Especulativa:**
Urban fantasy e afrofuturismo com raízes no folclore brasileiro e em mitologias africanas — o mesmo impulso de construir mundos coerentes, agora em prosa.

Seção implementada em `src/sections/Creative.tsx` (`#alem-do-codigo`), copy em `content.creative` (`src/data/content.ts`). Identidade visual distinta conforme decisão da Fase 1 (acentos violeta `#8B5CF6` / carmim `#E85D75`, ver seção "Decisões da Fase 1"). Cada card tem um array `links` — vazio por enquanto, com nota "em breve", já que ainda não há faixas/publicações reais confirmadas para linkar; popular `links` em `content.creative.cards` quando houver URLs reais.

---

## Contato

**Eyebrow:** Contato
**Título:** Vamos construir algo *com estrutura e alma*.

**Links confirmados:**
- GitHub → https://github.com/rodrigozan
- LinkedIn → https://www.linkedin.com/in/rodrigozandonadi/

**Canal de contato principal:** pendente de decisão (Fase 2/3 — formulário nativo vs. mailto vs. link externo).

---

## Footer

Rodrigo Zandonadi © 2026 · Phanter AI

---

## Decisões da Fase 1

### Paleta e tipografia
Tema único dark editorial (sem light mode — coerente com a referência alche.studio e com o protótipo real), com duas variações de acento sinalizando as duas frentes:

- **Base:** `--color-bg #0A0D18`, `--color-bg-panel #12162A`, `--color-bg-panel-2 #171C33`, `--color-text #EDEAE1`, `--color-muted #8B90A8`, `--color-line rgba(237,234,225,.09)`
- **Acento técnico/produto:** dourado `#C9A24B` + teal `#3FBFAE`
- **Acento autoral (música/ficção):** violeta `#8B5CF6` + carmim `#E85D75` — usado só na seção 4 (Fase 4) para sinalizar "outro modo" sem quebrar a base visual
- **Tipografia:** `Fraunces` (display/headings), `IBM Plex Sans` (corpo), `JetBrains Mono` (labels, tags, código)

Tokens aplicados em `src/index.css` via `@theme` do Tailwind v4.

### Bilíngue PT/EN
Decisão: **toggle PT/EN**, com PT-BR como idioma padrão. Motivo: conteúdo definitivo hoje só existe em PT-BR (fonte real do LinkedIn/GitHub); apresentação simultânea dobraria o esforço de copy antes de validar a estrutura. Estrutura de conteúdo (chaves de texto por seção, não strings soltas em componentes) deve ser prevista desde a Fase 2 para permitir plugar EN na Fase 5 sem retrabalho.

### Biblioteca de ícones
Decisão: **lucide-react** — tree-shakeable, estética fina/editorial compatível com o tom dark do site, sem dependência de sprite/fonte externa. Na prática, a versão instalada não inclui ícones de marca (GitHub/LinkedIn); esses dois foram implementados como SVG inline em `src/components/icons.tsx`.

## Decisões da Fase 5

### Motion
Decisão: **Framer Motion** (não GSAP+ScrollTrigger) — API declarativa em React, hook `useReducedMotion` nativo (evita reimplementar a checagem de `prefers-reduced-motion` feita manualmente na Fase 2), e menor superfície de configuração para o volume de motion deste site (reveals de seção + entrada do Hero). Sem conteúdo 3D no escopo do PRD, então o item "@react-three/fiber" da Fase 5 não se aplica. Não há painel de debug (Leva/Tweakpane) no projeto — `src/lib/env.ts` (`isDev`) permanece pronto para uso futuro caso um seja adicionado.

Todo reveal usa `whileInView` com `once: true` (não interrompe o scroll, não re-anima ao subir/descer) e cai para conteúdo estático (`initial={false}`) quando `prefers-reduced-motion: reduce` está ativo.

### i18n
Implementado: `src/data/content.ts` agora exporta `{ pt, en }`; `src/lib/i18n.tsx` + `src/lib/useLanguage.ts` fornecem `LanguageProvider`/`useLanguage()` com toggle PT/EN persistido em `localStorage` e refletido em `<html lang>`. Todo o copy estático (Hero, Manifesto, About, Works, Athos, Creative, Nav, Footer) está traduzido.

Exceção documentada: os itens de `works.json` (nome, resultado_destaque, descrição, tags) permanecem **somente em PT-BR** — são conteúdo dinâmico vindo do GitHub, e traduzi-los está fora do escopo desta fase (ver Backlog de v2). Em EN, a seção Works mostra os textos estáticos traduzidos com o conteúdo dos projetos ainda em português.

### Acessibilidade
- Link "pular para o conteúdo" (`.skip-link`), visível apenas em foco via teclado.
- Filtros de tag com `aria-pressed`; grupo com `aria-label` traduzido.
- Modal de projeto já tinha foco automático + fechamento via `Escape` (Fase 3); mantido.
- Toggle de idioma com `aria-label` descritivo no idioma atual.

### Performance
- `WorkModal` carregado via `React.lazy`/`Suspense` (só baixa o código do modal quando o usuário abre um projeto).
- Imagens de projeto com `loading="lazy"` + fallback de monograma via `onError` (Fase 3), evitando ícone de imagem quebrada quando `works/*.png` não existe.
- Sem Lighthouse rodado neste ambiente (sem Chrome com GPU/DevTools completo disponível); build de produção verificado via `vite build` — bundle principal ~334KB (~107KB gzip) após a adição do Framer Motion, chunk do modal separado (~1.3KB). Auditoria formal de LCP/TTI/CLS com Lighthouse fica como follow-up antes do lançamento (Fase 6).
