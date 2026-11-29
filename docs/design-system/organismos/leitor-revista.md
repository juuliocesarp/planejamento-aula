---
titulo: Leitor em revista
ordem: 2
resumo: As explicações de metodologias e de formas de avaliação, como uma revista que se folheia em página dupla.
---

# Leitor em revista

O projeto é uma revista, e as explicações pedagógicas também são. O leitor abre por cima da tela e mostra uma matéria por vez: a página da esquerda apresenta, a da direita explica e exemplifica.

<!-- exemplo: revista -->

## Layout

| Espaço | Como mostra |
|---|---|
| A partir de 900 × 540 px | Página dupla. A folha vira em 3D, como papel. |
| Menor que isso | Uma página por vez, com as setas embaixo da página |

O texto usa unidades do contêiner (`cqw`): a página sempre cabe inteira, do celular ao telão, sem rolagem dentro dela.

## Cada matéria tem

Chapéu, título, linha fina, como funciona, quando usar, um exemplo de aula, passos (quando houver), prós e contras e as fontes. As matérias vêm de `src/data/revistaPedagogica.ts`.

## Navegação

| Ação | Como |
|---|---|
| Próxima / anterior | Setas na tela, ← →, Page Up, Page Down, ou deslizar o dedo |
| Primeira / última | Home, End |
| Ir direto a uma matéria | **Sumário** |
| Fechar | ✕, Esc ou voltar do celular. Se aberto pelo “?” de uma Escolha, a lista continua aberta |

A troca de página é anunciada para leitores de tela.

## No código

```tsx
<LeitorRevista edicao="metodologias" inicio="experimento" onFechar={fechar} />
```

| Propriedade | Tipo | Descrição |
|---|---|---|
| `edicao` | `'metodologias' \| 'avaliacao'` | Qual revista |
| `inicio` | `string` | Id da matéria em que abre (opcional) |
| `onFechar` | `() => void` | Chamado ao fechar |

O leitor é carregado **sob demanda**: o código e as ilustrações só são baixados na primeira vez que alguém abre uma revista.
