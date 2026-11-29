---
titulo: Quadro (janela)
ordem: 1
resumo: A janela do sistema. No tema Escolar é um quadro negro com moldura de madeira, giz e apagador.
---

# Quadro

Mostra um conteúdo por cima da tela sem perder o contexto: a aula, os detalhes de um conteúdo, a escolha de semana.

<!-- exemplo: quadro -->

## Aparência por tema

| Tema | Aparência |
|---|---|
| Escolar | Quadro negro: moldura de madeira, lousa com pó de giz, bandeja com giz e apagador embaixo, letra branca legível |
| Revista e Sóbrio | Painel de vidro |

Em todos, o conteúdo **rola por dentro** da moldura, com respiro nas bordas; a moldura fica parada. No Escolar, o texto esmaece no topo e no fim, como se passasse por trás da madeira.

## Tamanhos

| Tamanho | Largura máxima | Use para |
|---|---|---|
| `p` | 30rem | Confirmações curtas, escolher semana |
| `m` | 46rem | Detalhes de um conteúdo |
| `g` (padrão) | 56rem | Edição (a aula inteira) |

## Comportamento

- **Fecha** pelo ✕, por Esc, pelo botão voltar do celular ou tocando fora. Só a janela de cima fecha (veja [Camadas](../padroes/camadas.md)).
- **Ampliar** (tamanhos `m` e `g`) ocupa a tela inteira com letra maior, para projetar em sala.
- **Foco:** ao abrir, vai para dentro do quadro; Tab circula só lá dentro; ao fechar, volta para o botão que abriu.
- **Rolagem da página trava** enquanto o quadro está aberto.
- **Entrada e saída:** sobe com efeito de mola (420 ms) e sai mais rápido (170 ms). Com “reduzir movimento”, fecha na hora.

## No código

```tsx
{aberto && (
  <Quadro titulo="Aula" tamanho="g" onFechar={() => setAberto(false)}>
    <div className="modal-cab">…</div>
    …
  </Quadro>
)}
```

| Propriedade | Tipo | Padrão | Descrição |
|---|---|---|---|
| `titulo` | `string` | | Nome da janela, lido por leitores de tela |
| `onFechar` | `() => void` | | Chamado depois da animação de saída |
| `tamanho` | `'p' \| 'm' \| 'g'` | `'g'` | Largura máxima |
| `ampliavel` | `boolean` | verdadeiro em `m` e `g` | Mostra o botão “Ampliar” |
| `classe` | `string` | | Classe extra para o conteúdo (ex.: `stack`) |
| `semX` | `boolean` | falso | Esconde o ✕ (só quando há outro jeito claro de sair) |

`Modal` é o nome antigo e continua funcionando; prefira `Quadro` em código novo.

> **Faça:** comece o conteúdo com o contexto (disciplina, semana, aula) e termine com a ação principal à direita.

> **Evite:** abrir um quadro só para mostrar uma frase. Para confirmar algo rápido, use um alerta no próprio lugar (veja [Ações que apagam](../padroes/acoes-destrutivas.md)).
