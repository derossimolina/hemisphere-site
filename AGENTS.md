# Hemisphere — Site Institucional (`hemisphere.derossi.dev`)

Consultoria da **derossi.dev** (J. de Rossi Molina Ltda.) de comércio internacional, risco geopolítico e dependência tecnológica. Público: diretorias de empresas industriais e exportadoras e as áreas de comércio internacional, compras e jurídico.

## Sistema Visual (Minimalismo Suíço · Paleta MP206)

- **Fundo claro (Cheviot):** `#f6f2e8`
- **Escuro / Tinta principal (Midnight Dreams):** `#002233`
- **Superfícies suaves (Pacific Panorama):** `#c0d6ea`
- **Acento (Isotonic Water):** `#ddff55`
- **Tipografia:** `Inter` (pesos `400` e `500`), sem fontes extras.
- **Regras de preservação:** `site/index.html` é a direção visual oficial gerada no Juice. Preserve o layout, espaçamentos, escala tipográfica e paleta; ao atualizar textos ou criar páginas internas (como `/privacidade/`, `/termos/` ou artigos de pesquisa), estenda apenas a partir das variáveis e componentes já existentes em `site/index.html`.

## Regras de texto

- **Escopo (23/12/2026):** não oferecer relações governamentais nem o antigo segmento "Poder e Relações Institucionais". Sistemas e operação de comércio exterior (NCM, trading, despacho) ficam na derossi.dev.
- **Voz:** "a Hemisphere" (terceira pessoa, feminino). Não usar "equipe" nem "nossa equipe".
- **Independência:** usar "No serviço, sem vínculo partidário". Não usar "apartidária" nem "non-partisan".
- **Método:** citar as quatro perguntas (quem decide, qual sinal vem antes, onde bloqueia a operação, quando agir), mas não o nome do método até o pedido no INPI ser protocolado. Não prometer previsão quantitativa: fato com fonte e data, probabilidades em faixas.
- **Preços:** nenhum valor no site; usar "Sem custo" ou "Sob consulta".
- **Webapp:** manter, mas sem "em desenvolvimento" nem "acesso antecipado" enquanto a decisão sobre ele estiver pendente.
- **Não publicar:** trechos marcados [CONFIRMAR] ou "NÃO PUBLICAR" nas notas de origem, a página "Independência e conduta" e o link para ela (só depois da revisão do advogado e de existir o outro sócio), e a afirmação de "vinte anos" de atuação.
- **Bilíngue:** todo texto visível leva `data-pt` e `data-en` no mesmo elemento (ver `site/assets/main.js`). Ao mudar o PT, atualizar o EN junto. Como o script troca o `textContent`, não colocar links dentro de elementos traduzidos.

## Contato

- `hemisphere@derossi.dev` (Hemisphere) e `contato@derossi.dev` (institucional)
- LinkedIn `hemisphere-risk`, Instagram `hemisphere.risk`
- Empresa controladora: `https://derossi.dev`
