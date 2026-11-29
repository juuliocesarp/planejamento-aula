---
titulo: Modo apresentação
ordem: 3
resumo: Slides em tela cheia, num quadro negro, para mostrar o planejamento no telão da escola.
---

# Modo apresentação

Transforma a visão geral do projeto em slides grandes, para projetar. No tema Escolar, os slides são escritos num quadro negro de moldura de madeira.

<!-- exemplo: apresentacao -->

## O que a visão geral apresenta

1. Capa do projeto.
2. O bimestre em cinco fases.
3. Um slide por semana, com o que cada disciplina trabalha.
4. A avaliação de cada disciplina.

“Apresentar esta semana”, na vista Semana a semana, abre direto no slide da semana escolhida.

## Controles

| Ação | Como |
|---|---|
| Próximo | → , Espaço, Page Down, deslizar para a esquerda, “Próximo” |
| Anterior | ← , Page Up, deslizar para a direita, “Anterior” |
| Primeiro / último | Home, End |
| Ir a um slide | Pontos embaixo (no celular, aparece o contador “3 / 13”) |
| Tela cheia | Botão ⛶ no canto |
| Sair | ✕, Esc ou voltar do celular |

## Classes de slide

| Classe | Para quê |
|---|---|
| `.slide-capa` | Título grande e centralizado |
| `.slide-chapeu` | Linha pequena acima do título (contexto) |
| `.slide-fatos` | Números grandes com legenda |
| `.slide-fases` | Fases do bimestre, com largura proporcional às semanas e mínimo para o nome caber |
| `.slide-semana__grade` | Uma coluna por disciplina |
| `.slide-nota` | Observação no rodapé (feriados, datas) |

## No código

```tsx
<Apresentacao titulo="Visão geral" slides={slides} inicio={3} onFechar={fechar} />
```

| Propriedade | Tipo | Descrição |
|---|---|---|
| `titulo` | `string` | Aparece no topo do quadro |
| `slides` | `{ id, rotulo, conteudo }[]` | `rotulo` nomeia o ponto de navegação |
| `inicio` | `number` | Índice do primeiro slide (padrão 0) |
| `onFechar` | `() => void` | Chamado ao sair |

> **Faça:** uma ideia por slide, com texto que se leia do fundo da sala.

> **Evite:** listas longas. Se não couber, divida em dois slides.
