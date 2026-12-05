# soberanos.com.br

Site de torcedor do São Paulo FC (apelido "Soberano"): guias + vitrine de afiliado da Shopee, monetizado com AdSense.
Site independente: sem escudo, sem fotos oficiais, sem se passar por loja oficial. Aviso no rodapé, em /sobre/ e em /loja/.

## Stack
- Astro 5 estático + Tailwind 4, copiado da estrutura do APLIQUES.
- Hospedagem: Cloudflare Pages ligado ao GitHub `bairroaki-afk/soberanos` (branch `main`). Build `npm run build`, saída `dist`.

## Estrutura
- Guias: `content/[tema]/[slug].mdx` (temas em `src/config.ts`: camisas, presentes, estadio, historia).
- Vitrine: `src/data/produtos.ts` (links `s.shopee.com.br` gerados no painel Shopee Afiliados do Flávio). Sem preço no site.
- No MDX: `<Produtos itens={['id', ...]} titulo="..." />` e `<Dica tipo="alerta|economia">`.
- Página da loja: `/loja/`.

## Padrão dos guias
- Mínimo 1.200 palavras, 1º parágrafo responde o título, tabela, listas, 4+ FAQ no frontmatter.
- Valores sempre como faixa estimada com ano de referência. Datas e títulos conferidos em fontes oficiais.
- `node scripts/checar-artigos.mjs` antes de publicar.
