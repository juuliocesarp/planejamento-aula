---
titulo: Arrastar e soltar
ordem: 1
resumo: Pegar uma ficha, ver ela levantar do quadro e soltar numa semana. Com mouse, toque e teclado.
---

# Arrastar e soltar

Usado para colocar conteúdos nas semanas do calendário e para ligar conteúdos às avaliações.

<!-- exemplo: arrastar -->

## As três fases

| Fase | O que a pessoa vê |
|---|---|
| Pegar | A ficha levanta: sombra de nível 3, leve inclinação, um pouco maior. Uma cópia segue o ponteiro (`DragOverlay`) e o lugar de origem fica marcado. |
| Levar | O alvo embaixo do ponteiro se destaca (contorno tracejado, fundo leve). |
| Soltar | A ficha encaixa no alvo e volta à sombra de papel. Um aviso rápido confirma quando a ação muda algo fora da vista. |

## Mouse, toque e teclado

| Entrada | Como começa | Por quê |
|---|---|---|
| Mouse | Depois de mover 6 px | Um clique simples continua abrindo os detalhes |
| Toque | Segurando 250 ms | Deslizar o dedo continua rolando a página |
| Teclado (no calendário) | Espaço na ficha, setas para mover, Espaço para soltar, Esc para cancelar | Quem não usa ponteiro também consegue; mas os botões abaixo são mais rápidos |

O alvo é o que está **embaixo do dedo ou do ponteiro**; só se não houver nenhum, vale o de maior sobreposição. Antes disso, no celular, a ficha caía na semana errada.

## Sempre há outro caminho

Arrastar não pode ser o único jeito de fazer algo ([WCAG 2.2, critério 2.5.7](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements)). Por isso:

- Cada ficha da estante tem **Colocar no calendário…**, que abre a escolha de bimestre e semana.
- Nos detalhes de um conteúdo há **Mudar de semana…** e **Devolver para a estante**.
- Na avaliação, cada item tem a lista **+ ligar conteúdo**.

> **Faça:** mostre onde soltar enquanto a pessoa arrasta (“Solte um conteúdo aqui”).

> **Evite:** animar a ficha voltando para a origem quando a soltura falha. Sem destino, ela simplesmente não muda de lugar.
