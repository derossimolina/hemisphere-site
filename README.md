# hemisphere-site

Site institucional do produto **Hemisphere** (`https://hemisphere.derossi.dev`), desenvolvido pela [derossi.dev](https://derossi.dev): forecasting, monitoramento via IA e análise de risco político e geopolítico com foco em dependência tecnológica.

## Estrutura

- `site/index.html` — Página inicial (`/`)
- `site/sobre/index.html` — Sobre o Hemisphere, webapp em desenvolvimento e trajetória da `derossi.dev` (`/sobre/`)
- `site/features/index.html` — Soluções & Entregáveis (`/features/`)
- `site/contato/index.html` — Formulário de contato via FormSubmit (`/contato/`)
- `site/assets/` — CSS, JS bilíngue (`PT` / `EN`), favicon oficial e imagens locais

## Prévia local

```bash
python3 -m http.server 8767 --directory site
```

Abra http://localhost:8767.

## Publicação (GitHub Pages)

O deploy automático está configurado em `.github/workflows/deploy-pages.yml` (publica a pasta `site/` a cada push na branch `main`).

Para o domínio customizado `hemisphere.derossi.dev` (definido em `site/CNAME`), configure no DNS de `derossi.dev`:

- **Tipo:** `CNAME`
- **Nome:** `hemisphere`
- **Destino:** `derossimolina.github.io`
