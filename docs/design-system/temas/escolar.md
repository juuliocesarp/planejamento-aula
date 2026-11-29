---
titulo: Tema Escolar
ordem: 2
resumo: A metáfora da sala de aula, peça por peça, e onde cada objeto aparece no sistema.
---

# Tema Escolar

É o tema padrão. A tela inteira é uma sala de aula: a página é a parede, o planejamento fica num quadro branco, as janelas são quadros negros e o que é ferramenta do sistema é de vidro.

## De que é feita cada coisa

| No sistema | Na sala | Onde aparece |
|---|---|---|
| Fundo da página | Parede com grão de tinta | Todas as telas |
| Área de trabalho | Quadro branco com moldura de alumínio e bandeja com canetões | Área principal, a partir de 761 px |
| Botões | Traço de canetão; o principal tem textura de tinta | Todos os botões |
| Página atual, fases | Marca-texto | Índice desta documentação, fases do bimestre |
| Cartões e caixinhas de conteúdo | Folha de papel presa com ímã da cor da disciplina | Calendário, avaliação |
| Estante de conteúdos | Mural de cortiça | Conteúdos e aulas |
| Janelas | Quadro negro com moldura de madeira, giz e apagador | Aula, detalhes, apresentação |
| Itens concluídos | Riscados com canetão | Lista de “Antes de finalizar” |
| Navegação, menus, busca | Vidro fosco | Topo, barra de etapas, listas flutuantes |
| Explicações de metodologia e avaliação | Revista impressa, em página dupla | Botão “?” e “Folhear a revista” |

<!-- exemplo: giz-caneta -->

## Dentro do quadro negro

A classe `.superficie-lousa` troca os tokens semânticos por cores de giz. Qualquer componente colocado dentro de um quadro negro (campo, botão, selo) passa a ser escrito a giz sem precisar de uma versão própria.

- Títulos e botões ganham a máscara `--tx-mascara-giz`, com as falhas do giz de verdade.
- O texto corrido continua liso, para não perder legibilidade.
- A rolagem acontece por dentro da moldura: a madeira não se move.

## Modo escuro: a sala à noite

No escuro, a parede escurece, o quadro branco vira um vidro escuro e os canetões ficam mais claros para manter o contraste. O quadro negro continua quadro negro.

> **Faça:** ao criar algo novo, pergunte que objeto da sala faz isso e use os materiais que já existem.

> **Evite:** inventar um material novo (metal, tecido, tijolo) para uma peça só. A sala precisa parecer uma sala só.
