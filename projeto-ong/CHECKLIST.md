# CHECKLIST — Entrega I

## Estrutura e Semântica
- [x] 3 páginas HTML: `index.html`, `projetos.html`, `cadastro.html`
- [x] `lang="pt-BR"`, `meta charset="UTF-8"`, `meta name="viewport"`
- [x] Landmarks semânticos: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- [x] Hierarquia de títulos lógica (`h1` → `h2` → `h3`)

## Imagens (múltiplos formatos)
- [x] SVG base em cada página
- [x] PNG + WEBP gerados para cada ilustração
- [x] Uso de `<picture>` com `source type="image/webp"` e `image/png` + `img` fallback

## Formulário (cadastro.html)
- [x] Campos: nome, e-mail, CPF, telefone, data de nascimento, endereço, CEP, cidade, estado
- [x] `required` + `title` onde útil
- [x] `pattern` para CPF (`000.000.000-00`), telefone (`(00) 00000-0000`), CEP (`00000-000`)
- [x] Agrupamento com `<fieldset>` e `<legend>`
- [x] `autocomplete`/`inputmode` adequados

## Validação e Entrega
- [x] Validação no W3C (sem erros bloqueantes)
- [x] Repositório **público** no GitHub com toda a estrutura
- [x] README com instruções e (opcional) GitHub Pages
