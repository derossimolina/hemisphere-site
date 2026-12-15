# hemisphere-site

Site da **Hemisphere** (`https://hemisphere.derossi.dev`), consultoria da [derossi.dev](https://derossi.dev) de análise de risco político e geopolítico com foco em dependência tecnológica. As regras de texto e de visual estão em `AGENTS.md`.

## Estrutura

- `site/index.html` — Página inicial (`/`)
- `site/features/index.html` — Soluções: menu em acordeão com 4 segmentos (`/features/`)
- `site/features/<segmento>/index.html` — uma página por segmento, com os 11 serviços do portfólio divididos entre elas; valores só "sem custo" ou "sob consulta"
- `site/metodo/index.html` — Método: as quatro perguntas e as regras de rigor (`/metodo/`)
- `site/sobre/index.html` — Sobre a Hemisphere, a `derossi.dev`, quem conduz e o webapp (`/sobre/`)
- `site/contato/index.html` — Contato com formulário via FormSubmit, sigilo e prazo de resposta (`/contato/`)
- `site/assets/` — CSS, JS bilíngue (`PT` / `EN`), favicon oficial e imagens locais

## Prévia local

```bash
python3 -m http.server 8767 --directory site
```

Abra http://localhost:8767.

## Publicação (GitHub Pages)

O deploy automático está configurado em `.github/workflows/deploy-pages.yml` (publica a pasta `site/` a cada push na branch `main`). Commits locais não publicam nada; o push publica.

Para o domínio customizado `hemisphere.derossi.dev` (definido em `site/CNAME`), configure no DNS de `derossi.dev`:

- **Tipo:** `CNAME`
- **Nome:** `hemisphere`
- **Destino:** `derossimolina.github.io`
