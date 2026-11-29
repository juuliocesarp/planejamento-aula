---
titulo: Disciplina, avatar e ímã
ordem: 4
resumo: As peças que dizem de quem ou de que disciplina é cada coisa.
---

# Disciplina, avatar e ímã

<!-- exemplo: identidade -->

## Etiqueta de disciplina (`DiscTag`)

Bolinha na cor da disciplina mais o nome. Use sempre que algo pertence a uma disciplina: cabeçalho de aula, colunas da visão geral, avaliação.

| Propriedade | Tipo | Descrição |
|---|---|---|
| `d` | `'fis' \| 'geo' \| 'his' \| 'red' \| 'gl'` | A disciplina |
| `curto` | `boolean` | Usa o nome curto (ex.: “Gram. e Lit.”) onde falta espaço |

## Avatar

Iniciais num círculo na cor da disciplina. Sem foto: o projeto não guarda imagem de ninguém.

| Propriedade | Tipo | Descrição |
|---|---|---|
| `perfil` | `Perfil` | De onde vêm as iniciais |
| `cor` | cor CSS | Normalmente `var(--c-<disciplina>)` |
| `grande` | `boolean` | Versão grande, usada no login |

O avatar é decorativo (`aria-hidden`): o nome sempre aparece em texto ao lado.

## Ímã

Um ímã redondo, com brilho, que “prende” um cartão no quadro. Só aparece no tema Escolar; nos outros, não ocupa espaço.

```tsx
<div style={{ position: 'relative' }}>
  <Ima cor="var(--c-geo)" />
  …conteúdo do cartão…
</div>
```

O cartão precisa de `position: relative`, porque o ímã é posicionado no meio da borda de cima.

> **Nota:** estas peças leem os dados das disciplinas e dos perfis (`src/data/base.ts`). Junto com `Fontes` e o leitor em revista, são as partes do design system ligadas ao conteúdo do projeto; as demais não sabem nada sobre planejamento.
