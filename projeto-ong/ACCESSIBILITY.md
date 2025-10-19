# Acessibilidade — Checklist Rápido (WCAG 2.1 AA)

## Teclado
- [x] Acesse todas as páginas usando **Tab/Shift+Tab** (sem armadilhas de teclado).
- [x] Link **Pular para conteúdo** no topo (`#conteudo`).

## Estrutura e Semântica
- [x] Apenas um `<h1>` por página; subtítulos com `h2/h3`.
- [x] Landmarks: `header`, `nav`, `main`, `footer`.
- [x] `aria-current="page"` nos links ativos do menu.

## Formulário
- [x] `label` associado a cada `input` via `for`/`id`.
- [x] `required`, `pattern`, `title` e `autocomplete` adequados.
- [x] Campos com `inputmode` para facilitar no mobile.

## Imagens
- [x] `<picture>` com `webp`/`png` e `<img>` fallback.
- [x] `alt` descritivo para imagens informativas.
- [x] Imagens decorativas poderiam ter `alt=""` (não aplicável aqui).

## Contraste (dica)
- Valide com Lighthouse/axe: **≥ 4.5:1** para texto normal; **≥ 3:1** para grande.
- Evite texto sobre imagens sem plano de fundo sólido.

## Testes sugeridos (manual)
1. Navegue só com teclado (Tab/Enter/Espaço/Esc).
2. Use leitor de tela (NVDA/VoiceOver) e verifique ordem/rotulagem.
3. Rode Lighthouse (Chrome DevTools → Lighthouse → Accessibility).
