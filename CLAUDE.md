# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## O que é este repositório

Monorepo de portfólio pessoal de Rodrigo Zan (dev, músico, criador de ficção especulativa). O código da aplicação vive em `rodrigozan/`; a raiz do repo contém apenas documentação de planejamento (`PRD.md`, `PLANO_EXECUCAO.md`) e não tem `package.json` funcional próprio.

**Estado atual: projeto ainda não implementado.** `rodrigozan/` é o scaffold padrão gerado pelo `create-vite` (template react-ts), sem customização — `src/App.tsx` ainda é a tela de boas-vindas do Vite. Antes de implementar qualquer seção, leia `PRD.md` (requisitos e escopo v1) e `PLANO_EXECUCAO.md` (fases/sprints) na raiz — eles definem a arquitetura de informação, decisões pendentes e ordem de execução esperada.

## ATENÇÃO

NUNCA DELETE A PASTA NODE MODULES QUANDO DER ERRO EM UMA DEPENDENCIA NOVA INSTALADA. DELETE SÓ A DEPENDENCIA. NÃO TEM NEXO FAZER ISSO.

## Comandos

Todos os comandos rodam dentro de `rodrigozan/`:

```
npm run dev       # servidor de desenvolvimento (Vite)
npm run build     # tsc -b && vite build — type-check completo antes do bundle
npm run lint      # eslint .
npm run preview   # serve o build de produção localmente
```

Não há suíte de testes configurada ainda.

## Arquitetura (conforme PRD/Plano — a construir)

- **Stack**: React 19 + Vite + TypeScript. Estilo (Tailwind é a recomendação em aberto), roteamento (single-page com scroll vs. React Router) e biblioteca de motion (Framer Motion vs. GSAP+ScrollTrigger) ainda são decisões pendentes — ver seção 9 do PRD antes de introduzir qualquer uma dessas dependências.
- **Dados de projetos ("Works")**: devem vir de um JSON versionado em `src/data/works.json` (schema: `id, nome, resultado_destaque, descricao, tags[], imagem, ano, link`), nunca hardcoded em componentes — o usuário edita esse arquivo diretamente para atualizar a lista de projetos.
- **Estrutura de pastas planejada**: `src/components`, `src/sections`, `src/data`, `src/assets`, `src/lib`.
- **Duas identidades coexistindo no site**: frente técnica/produto (Works, sub-marca Athos Management) e frente autoral (música/ficção especulativa) — devem ter peso visual equivalente, não uma tratada como apêndice da outra.
- **Restrições não-funcionais que valem para qualquer código novo**:
  - Todo conteúdo crítico (nome, tagline, CTAs, textos de case) precisa existir como texto real no DOM — nunca só dentro de canvas/WebGL.
  - Qualquer painel de debug (Leva/Tweakpane/dat.GUI) deve ser condicionado a `import.meta.env.DEV`.
  - Metas de performance: LCP < 2.5s, TTI < 3.5s em 4G médio.
  - i18n PT/EN: estrutura de conteúdo deve prever isso desde o início, mesmo que a implementação de EN venha depois.
