---
titulo: Progresso e verificação
ordem: 3
resumo: Barra que mostra quanto falta (ou quanto passou) e a lista do que ainda está pendente.
---

# Progresso e verificação

## Barra

Mostra uma quantidade em relação a um total: pontos da avaliação (de 10) e minutos dos momentos da aula (de 50 ou 100).

<!-- exemplo: progresso -->

- Embaixo, à esquerda, o valor (“6,5 / 10”); à direita, o que falta (“Faltam 3,5”), “Completo” ou, em vermelho, “Passou 10”.
- No tema Escolar, a barra é hachurada, como pintada a canetão.
- Leitores de tela recebem o valor pelo papel `meter`.

| Propriedade | Tipo | Descrição |
|---|---|---|
| `valor` | `number` | Quanto já foi usado |
| `max` | `number` | O total esperado |
| `rotulo` | `string` | O que está sendo medido (lido por leitores de tela) |

## Lista de verificação

Mostra o que está feito e o que falta, com um link “Resolver” que leva direto à etapa certa.

<!-- exemplo: checklist -->

- No tema Escolar, o item concluído é riscado com um traço de canetão ondulado.
- Pendências **não bloqueiam** nada. A lista informa; quem decide é a pessoa.

> **Faça:** escreva cada item como um resultado (“Avaliação somando 10 pontos”).

> **Evite:** itens vagos como “Revisar avaliação”. A pessoa não sabe quando o item está pronto.
