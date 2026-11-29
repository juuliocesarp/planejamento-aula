---
titulo: Texturas
ordem: 6
resumo: Papel, giz, madeira e cortiça desenhados por código, sem fotos, e onde cada um aparece.
---

# Texturas

O realismo do tema Escolar vem de texturas geradas por código (SVG com ruído `feTurbulence`), e não de fotos.

**Por quê:** pesam pouco (alguns kB, dentro do próprio CSS), ficam nítidas em qualquer tela, funcionam no modo escuro e não dependem de licença de imagem.

<!-- exemplo: texturas -->

| Token | Imita | Onde aparece |
|---|---|---|
| `--tx-grao` | Grão de papel e de parede | Fundo da página (a parede da sala) |
| `--tx-po-giz` | Pó de giz | Quadros negros, blocos de código desta documentação |
| `--tx-mascara-giz` | Falhas do giz | Títulos e traços dentro do quadro negro |
| `--tx-madeira`, `--tx-madeira-v` | Veio de madeira | Moldura do quadro negro |
| `--tx-cortica` | Cortiça | Estante de conteúdos |
| `--tx-bandeja-caneta` | Dois canetões e um apagador | Bandeja do quadro branco |
| `--tx-bandeja-giz` | Três gizes e um apagador | Bandeja do quadro negro |
| `--tx-risco` | Traço de canetão ondulado | Itens concluídos na lista de verificação |

> **Faça:** use textura em superfícies grandes e paradas (parede, moldura, quadro).

> **Evite:** textura atrás de texto pequeno. O ruído diminui o contraste real da letra.

## Vidro

O vidro do sistema imita o “vidro líquido” da Apple só com CSS. Ele é feito de cinco camadas, todas em tokens:

| Token | O que faz |
|---|---|
| `--glass-bg` | Cor de fundo bem transparente (cerca de 50%) |
| `--glass-filtro` | Desfoque forte, mais saturação e um pouco de brilho: as cores de trás atravessam o vidro |
| `--glass-reflexo` | Gradiente de luz em diagonal, como a luz batendo na superfície |
| `--glass-brilho` | Bordas internas claras: a quina do vidro pega luz em cima e à esquerda |
| `--glass-shadow` | Sombra em três camadas, curta e difusa, para flutuar sem manchar o fundo |

No Chrome e no Edge, o vidro também **distorce de leve o que está atrás**, como uma lente (filtro SVG `#vidro-refracao`, em `index.html`). Os outros navegadores não aplicam filtros SVG no fundo; neles o vidro fica com as outras quatro camadas. Quem pede menos transparência no aparelho não recebe a distorção.

> **Faça:** use `.vidro`, `.menu-pop` ou `.vidro-atras` (barras com menus dentro) em vez de recriar o efeito.

> **Evite:** véu escuro ou vidro atrás de janelas e listas. O fundo de um quadro, da revista ou de uma gaveta é transparente ou, no máximo, desfocado; se escurecer, o vidro da frente fica cinza.

## Cuidados

- A parede usa `background-attachment: fixed` só no tema Escolar. Navegadores de celular que não suportam simplesmente rolam o fundo junto.
- Textura nova vai em `tokens.css`, com um comentário dizendo o que imita.
