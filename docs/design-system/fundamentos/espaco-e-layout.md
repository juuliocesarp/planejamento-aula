---
titulo: Espaço e layout
ordem: 3
resumo: Escala de espaçamento, larguras, pontos de quebra do celular ao telão e a ordem das camadas.
---

# Espaço e layout

## Escala de espaçamento

Múltiplos de 4 px. Use o token, não o número.

<!-- exemplo: espacos -->

| Token | Valor | Uso típico |
|---|---|---|
| `--esp-1` | 0,25rem (4 px) | Entre ícone e texto |
| `--esp-2` | 0,5rem (8 px) | Entre itens de uma linha |
| `--esp-3` | 0,75rem (12 px) | Entre campos; `.stack` usa este |
| `--esp-4` | 1rem (16 px) | Padding de cartão no celular |
| `--esp-5` | 1,5rem (24 px) | Entre blocos |
| `--esp-6` | 2rem (32 px) | Entre seções |
| `--esp-7` | 3rem (48 px) | Respiro de página |
| `--margem-pagina` | `clamp(0.8rem, 3vw, 2rem)` | Margem lateral, cresce com a tela |

## Larguras

| Token | Valor | Para quê |
|---|---|---|
| `--largura-texto` | 65ch | Parágrafos longos |
| `--largura-max` | 112rem | Limite do conteúdo; em telas a partir de 2000 px as semanas passam a duas colunas |

## Pontos de quebra

O layout se adapta ao espaço, não ao aparelho. Estes são os pontos em que algo muda:

| Largura | O que muda |
|---|---|
| até 640 px | A lista da Escolha vira uma folha que sobe de baixo |
| até 760 px | As etapas descem para uma barra de vidro embaixo; o quadro branco perde a moldura |
| 900 × 540 px ou mais | O leitor em revista mostra duas páginas |
| até 1099 px | Nesta documentação, o índice vira gaveta |
| a partir de 2000 px | Semanas em duas colunas no calendário |

As telas são testadas em 360, 390, 768, 1024, 1366, 1440 e 2560 px de largura.

## Grades sem estouro

Grade com uma coluna implícita cresce até a largura natural do filho mais largo, e um `<select>` com opções longas estoura a tela do celular. Por isso `.stack`, `.field` e outras grades de uma coluna declaram `grid-template-columns: minmax(0, 1fr)`.

> **Faça:** em grade nova, use `minmax(0, 1fr)` ou `minmax(min(100%, 12rem), 1fr)` nas colunas.

## Ordem das camadas (z-index)

| Token | Valor | Quem fica nessa altura |
|---|---|---|
| `--z-barra` | 20 | Barras fixas dentro da página (ferramentas do calendário) |
| `--z-topo` | 30 | Topo do site, barra de etapas |
| `--z-gaveta` | 46 | Estante no celular, índice desta documentação, menus |
| `--z-toast` | 55 | Avisos rápidos |
| `--z-janela` | 60 | Quadros (janelas) |
| `--z-revista` | 70 | Leitor em revista (abre por cima de um quadro) |
| `--z-apresentacao` | 80 | Modo apresentação (cobre tudo) |

Nunca use um número solto. Se precisar de uma altura nova, crie o token aqui.
