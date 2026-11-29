---
titulo: Leitor em revista
ordem: 2
resumo: As explicações de metodologias e de formas de avaliação, como uma revista que se folheia em página dupla.
---

# Leitor em revista

O projeto é uma revista, e as explicações pedagógicas também são. O leitor abre por cima da tela e cada matéria ocupa quatro páginas (duas páginas duplas):

| Página | Conteúdo |
|---|---|
| 1. Abertura | Ilustração, chapéu, título, linha fina e o parágrafo de entrada |
| 2. Como funciona | Texto com capitular, frase em destaque entre fios, quando usar e, nas avaliações, prós e contras |
| 3. Na prática | A aula minuto a minuto e as dicas (metodologias), ou como aplicar e um modelo de instrumento “para recortar” (avaliações) |
| 4. Na sala de aula | Uma cena de diálogo, o exemplo no projeto da revista e, nas avaliações, dicas e armadilhas |

Cenas, modelos e exemplos são ilustrações escritas pela IA e aparecem marcados com ✦. A base teórica de cada matéria está nas fontes do rodapé. Se o texto não couber, a letra diminui até 80% para a página caber sem rolar; abaixo disso, a página rola por dentro.

<!-- exemplo: revista -->

## Layout

| Espaço | Como mostra |
|---|---|
| A partir de 900 × 540 px | Página dupla. A folha vira em 3D, como papel. |
| Menor que isso | Uma página por vez, com as setas embaixo da página |

O texto usa unidades do contêiner (`cqw`): a página sempre cabe inteira, do celular ao telão, sem rolagem dentro dela.

## Cada matéria tem

Os textos vêm de `src/data/metodologias.ts`, `src/data/ajudas.ts` e `src/data/revistaConteudo.ts` (abertura, destaque, cena, dicas, armadilhas e instrumento), organizados em `src/data/revistaPedagogica.ts`.

## Navegação

| Ação | Como |
|---|---|
| Próxima / anterior | Setas na tela, ← →, Page Up, Page Down, ou deslizar o dedo |
| Primeira / última | Home, End |
| Ir direto a uma matéria | **Sumário** |
| Fechar | ✕, Esc ou voltar do celular. Se aberto pelo “?” de uma Escolha, a lista continua aberta |

Atrás da revista não há véu escuro: a página fica só desfocada.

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
