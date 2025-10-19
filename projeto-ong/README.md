# Plataforma para ONGs — Entrega I (Fundamentos e Estruturação)

Base **HTML5 semântica** de uma plataforma para ONGs, contemplando 3 páginas obrigatórias,
formulário completo com **validações nativas** e **imagens em múltiplos formatos** (SVG, PNG, WEBP).

## ✅ Páginas
- `index.html`: apresentação da organização (missão/visão/valores) + **contato**.
- `projetos.html`: projetos sociais, **voluntariado** e **como doar**.
- `cadastro.html`: **formulário completo** (nome, e-mail, CPF, telefone, data de nascimento, endereço, CEP, cidade, estado) com `required`, `pattern`, `fieldset/legend` e `title`.

## 🗂️ Estrutura
```
/projeto-ong
├── index.html
├── projetos.html
├── cadastro.html
└── imagens/
    ├── logo.svg
    ├── hero_missao.{svg,png,webp}
    ├── sede.{svg,png,webp}
    ├── projeto_educacao.{svg,png,webp}
    ├── projeto_saude.{svg,png,webp}
    ├── voluntariado.{svg,png,webp}
    └── cadastro.{svg,png,webp}
```

## 🌐 Validação W3C
1. Acesse <https://validator.w3.org/>.
2. Use a aba **Validate by Direct Input**, cole o conteúdo do HTML e valide **cada** arquivo.
3. Corrija eventuais avisos/erros (se houver) e salve.

## 🚀 Publicação no GitHub (público)
1. Crie um repositório **público** no GitHub (ex.: `plataforma-ong-entrega-I`).
2. Faça upload de todos os arquivos da pasta `projeto-ong/` (mantenha a mesma estrutura).
3. (Opcional) Ative **GitHub Pages**: Settings → Pages → Deploy from branch → `main` / root.
4. Adicione este repositório no currículo/LinkedIn.

## 📌 Observações
- Imagens otimizadas em **SVG, PNG e WEBP** (com `<picture>` para fallback).
- HTML com `lang="pt-BR"`, `meta charset` e `meta viewport`.
- Campos com `required` e **máscaras via `pattern`** para CPF, telefone e CEP.
- Acessibilidade: navegação clara, landmarks semânticos (`header`, `main`, `nav`, `footer`).

Veja também: `CHECKLIST.md` e `VALIDATION.md`.
