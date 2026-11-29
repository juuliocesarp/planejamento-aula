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

## Cuidados

- A parede usa `background-attachment: fixed` só no tema Escolar. Navegadores de celular que não suportam simplesmente rolam o fundo junto.
- Textura nova vai em `tokens.css`, com um comentário dizendo o que imita.
