# Plano de publicação e SEO — soberanos.com.br

Data: 05/12/2026. Autor dos textos: Flávio Cerqueira.

**Aviso sobre dados:** ainda não há Search Console com dados nem ferramenta de palavras-chave. Busca e concorrência abaixo são **estimativas qualitativas (A/M/B)**. Reavaliar com o Search Console após 4 a 6 semanas de indexação. Nenhum número de volume foi inventado.

## 1. Objetivo e estratégia

- **Receita:** AdSense (aprovação primeiro) + comissão Shopee (vitrine e blocos `<Produtos>` nos textos).
- **Quem disputa a busca:** portais grandes (ge, UOL, Lance, ESPN) dominam notícia quente e resultado de jogo. Sites de torcedor (Arquibancada Tricolor, SPFC.net) dominam o dia a dia do clube. **Não dá para ganhar de frente em "notícia do São Paulo hoje".**
- **Onde dá para ganhar:**
  1. **Guias perenes de cauda longa**, que portais não fazem bem: camisa original, tamanhos, presentes, como chegar ao Morumbis, setores, o que levar, história e apelidos. Rendem tráfego o ano inteiro e convertem na Shopee.
  2. **Notícias de serviço**, sem resultado ao vivo: "onde assistir", "quanto custa o ingresso", "como comprar ingresso", "o que muda para o torcedor". Escritas antes dos jogos importantes, com fonte oficial.
  3. **Datas comerciais:** Natal, Dia dos Pais, aniversário do clube (25/01), lançamento de camisa nova. São os picos de venda na Shopee.

## 2. Ritmo (enxuto, para economizar tokens e builds)

| Fase | Período | Ritmo | Foco |
|---|---|---|---|
| Aprovação AdSense | dez/2026 a jan/2027 | 3 textos por semana | Chegar a 15–20 páginas boas antes de pedir revisão |
| Crescimento | fev a abr/2027 | 2 guias + 1 notícia por semana | Estádio, camisas, temporada 2027 |
| Manutenção | a partir de mai/2027 | 1 guia + notícias de jogo grande | Atualizar o que o Search Console mostrar |

- **Publicar em lote:** juntar 2 ou 3 textos por push, para gastar poucos builds dos 500 por mês da conta.
- **Sempre rodar** `node scripts/checar-artigos.mjs` e `npm run build` antes do push.
- **Depois do push:** rodar `npm run indexnow` com as URLs novas e pedir indexação no Search Console só das páginas principais.

## 3. Pautas — ordem de publicação

### Lote 1 (até 12/12) — completar o "pacote mínimo" do AdSense
| # | Tema | Slug sugerido | Palavra principal | Busca/Conc. | Loja |
|---|---|---|---|---|---|
| 1 | estadio | como-chegar-ao-morumbis | como chegar ao Morumbis | A / M | — |
| 2 | estadio | setores-do-morumbis | setores do Morumbis | M / M | jaqueta, boné |
| 3 | camisas | tabela-de-medidas-camisa-sao-paulo | tamanho camisa São Paulo | M / B | camisas |
| 4 | historia | titulos-do-sao-paulo | quantos títulos o São Paulo tem | A / A | retrô |

### Lote 2 (até 19/12) — Natal e fim de ano
| # | Tema | Slug | Palavra principal | Busca/Conc. | Loja |
|---|---|---|---|---|---|
| 5 | presentes | presente-de-natal-sao-paulino | presente de Natal são-paulino | M / B | tudo |
| 6 | presentes | presentes-para-crianca-sao-paulina | presente criança São Paulo | B / B | infantil |
| 7 | camisas | camisa-retro-do-sao-paulo | camisa retrô São Paulo | M / M | retrô |
| 8 | noticias | eleicao-presidencial-sao-paulo-2026 | eleição São Paulo FC | M / A | — (só com resultado oficial) |

### Lote 3 (até 9/1) — pré-temporada 2027
| # | Tema | Slug | Palavra principal | Busca/Conc. |
|---|---|---|---|---|
| 9 | estadio | como-comprar-ingresso-sao-paulo | ingresso São Paulo como comprar | A / M |
| 10 | estadio | socio-torcedor-sao-paulo | sócio torcedor São Paulo vale a pena | M / M |
| 11 | noticias | calendario-sao-paulo-2027 | calendário São Paulo 2027 | M / A |
| 12 | historia | idolos-do-sao-paulo | maiores ídolos do São Paulo | M / M |

### Lote 4 (jan/2027) — aniversário e Paulistão
| # | Tema | Slug | Palavra principal |
|---|---|---|---|
| 13 | historia | aniversario-do-sao-paulo-fundacao | quando o São Paulo foi fundado |
| 14 | camisas | camisa-sao-paulo-2027 | camisa nova São Paulo 2027 (só após lançamento oficial) |
| 15 | estadio | o-que-levar-ao-morumbis | o que pode levar no Morumbis |
| 16 | historia | sao-paulo-mundial-2005 | São Paulo Mundial 2005 |

Depois do lote 4: pedir a revisão do AdSense (se ainda não tiver pedido) e reavaliar as pautas com os dados do Search Console.

## 4. Notícias de jogos importantes — modelo de serviço

Publicar **de 2 a 4 dias antes** só de jogos que movem busca: clássicos (Corinthians, Palmeiras, Santos), finais, mata-mata e estreias. Nada de resultado ao vivo.

Estrutura fixa (cerca de 400–600 palavras):
1. 1º parágrafo: data, hora, local, competição e onde assistir (fonte: clube, federação ou emissora).
2. Lista: como chegar e horário de abertura dos portões, se o jogo for no Morumbis.
3. Lista: situação na tabela e o que está em jogo (fonte: tabela oficial).
4. Desfalques e possíveis escalações **só se publicados pelo clube ou pela imprensa, citando a fonte**.
5. Links internos: guia do estádio, ingressos e loja.

**Movimentações (mercado):** uma matéria-resumo por mês ("mercado da bola de janeiro"), sempre separando **confirmado (anúncio oficial)** de **especulação (fonte X)**. Não publicar boato sem fonte.

## 5. SEO técnico (já feito / a fazer)

- [x] Sitemap, robots.txt, canonical, ads.txt, dados estruturados (Article, NewsArticle, FAQPage, BreadcrumbList).
- [x] Chave IndexNow publicada em `public/`.
- [x] Search Console: propriedade de domínio criada; TXT na Cloudflare.
- [ ] Verificar o Search Console e enviar `sitemap.xml` (depois que o DNS propagar).
- [ ] Bing Webmaster: importar do Search Console.
- [ ] AdSense: verificar o site e pedir revisão (melhor com 15+ páginas).
- [ ] Redirecionar `www` para o domínio sem www (regra na Cloudflare) ou adicionar `www` também no Pages.
- [ ] Imagem Open Graph padrão (tricolor, sem escudo) para compartilhamento no WhatsApp.

## 6. Regras on-page (valem para todo texto)

- Title até 60 caracteres, com a palavra principal no início; description até 155.
- 1º parágrafo responde a pergunta do título.
- H2 em forma de pergunta quando fizer sentido ("Quanto custa o ingresso?").
- **Links internos:** todo texto linka 2 ou 3 outros textos e, quando fizer sentido, a `/loja/`. Guias-pilar: `camisa-do-sao-paulo-original` (camisas), `presentes-para-sao-paulino` (presentes), `como-chegar-ao-morumbis` (estádio), `por-que-sao-paulo-e-chamado-de-soberano` (história).
- **Afiliado:** no máximo 1 ou 2 blocos `<Produtos>` por texto, ligados ao assunto. Notícia de jogo não leva bloco de produto (o AdSense e o leitor não gostam).
- **Não canibalizar:** "camisa original" fica só no guia de camisa original; a tabela de medidas linka para ele e não disputa o termo. "Títulos" (pauta 4) é o pilar de títulos; o texto do Soberano linka para ele com a âncora "todos os títulos".
- **Marca:** nunca escudo, foto oficial nem a frase "loja oficial". Mantém o aviso de site independente.
- **Datas e números:** só com fonte; valores como faixa estimada com o ano de referência.

## 7. Como medir (a cada 2 semanas, leve)

| O quê | Onde | Ação |
|---|---|---|
| Páginas indexadas | Search Console > Páginas | Pedir indexação das que faltarem |
| Consultas com impressão e CTR baixo | Search Console > Desempenho | Reescrever title/description |
| Posição 8–20 | Search Console | Reforçar o texto e os links internos |
| Cliques na Shopee | Painel Shopee Afiliados > Relatório de cliques | Trocar produtos sem clique |
| Links quebrados ou fora de estoque | Clicar nos links da vitrine | Gerar link novo ou remover |
