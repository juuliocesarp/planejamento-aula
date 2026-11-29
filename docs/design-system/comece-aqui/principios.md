---
titulo: Princípios
ordem: 2
resumo: As sete ideias que decidem as escolhas de desenho quando uma regra não resolve.
---

# Princípios

Quando uma regra não dá conta de uma situação nova, estas ideias decidem.

## 1. A sala de aula é a metáfora; a revista é o produto

As interações lembram a escola: quadro branco, canetão, quadro negro, giz, ímã. O que vai virar revista (as explicações de metodologia e de avaliação) aparece como revista, em página dupla.

Uma metáfora conhecida aproxima o modelo que a pessoa tem na cabeça do modelo do sistema. É o que Don Norman chama de *modelo conceitual*: quando os dois combinam, o uso parece óbvio ([Norman, 2013](https://en.wikipedia.org/wiki/The_Design_of_Everyday_Things)).

**Na prática:** antes de inventar uma forma nova, pergunte que objeto da escola faz isso.

## 2. Conteúdo antes de enfeite

Texturas, madeira e sombras ajudam a reconhecer o objeto. Nunca disputam com o texto. Uma interface deve mostrar só o que ajuda a tarefa; o resto compete por atenção (heurística 8 de Nielsen, [NN/g](https://www.nngroup.com/articles/ten-usability-heuristics/)).

**Na prática:** se tirar um efeito não muda o entendimento, tire.

## 3. Tudo que se toca parece tocável

Canetão é botão. Ficha com ímã é algo que se pode pegar. Ao pegar, a ficha levanta e faz sombra. Norman chama esses sinais de *significantes*: eles mostram onde agir, e o retorno imediato confirma o que aconteceu.

**Na prática:** se algo se move, mostre isso antes (cursor, ímã, alça) e durante (sombra, encaixe).

## 4. O sistema é de vidro

Navegação, menus, listas flutuantes e a busca são de vidro fosco. O que é da aula (fichas, folhas, quadros) é de papel, madeira e giz. Assim fica claro o que é “ferramenta” e o que é “conteúdo”.

**Na prática:** componente novo de navegação usa as variáveis `--glass-*`, nunca uma cor sólida inventada. Atrás de janelas e listas não há véu escuro nem vidro: no máximo um desfoque. Um véu escuro deixava o vidro cinza. Veja [Texturas](../fundamentos/texturas.md#vidro).

## 5. Nada se perde sem aviso

O sistema salva sozinho. Ação que apaga pede confirmação dizendo o que some e se dá para desfazer. Texto da IA vem sempre marcado e com fonte. Isso segue as heurísticas 3 (controle e liberdade) e 5 (prevenção de erros).

**Na prática:** veja [Ações que apagam](../padroes/acoes-destrutivas.md) e [Cuidar dos dados](../padroes/dados.md).

## 6. Do celular ao telão

O mesmo fluxo funciona em 360 px e em 2560 px. No celular, a navegação desce para perto do polegar. No telão da escola, a visão geral vira apresentação.

**Na prática:** teste toda tela nas larguras de [Testes](../qualidade/testes.md) antes de pedir aprovação.

## 7. Um sistema, várias roupas

Componentes só leem tokens. Um tema novo é um arquivo de CSS, não uma reforma.

**Na prática:** nenhuma cor, fonte ou raio fixo dentro de componente. Veja [Temas](../temas/temas.md).
