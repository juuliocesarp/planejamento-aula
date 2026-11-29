---
titulo: Movimento
ordem: 5
resumo: Durações, curvas e as regras para animar sem atrapalhar, incluindo quem prefere menos movimento.
---

# Movimento

Animação aqui tem uma função: mostrar o que mudou e de onde veio. Uma janela que sobe do lugar onde foi aberta, uma ficha que levanta ao ser pega, uma página da revista que vira.

<!-- exemplo: movimento -->

## Durações

| Token | Valor | Para quê |
|---|---|---|
| `--dur-rapida` | 140 ms | Resposta a toque e mouse (cor, borda, pressão) |
| `--dur-media` | 240 ms | Itens que aparecem: menu, aviso, ficha que levanta |
| `--dur-lenta` | 420 ms | Quadros que abrem |
| `--dur-pagina` | 680 ms | Virar a página da revista |

A resposta ao toque precisa começar em menos de 0,1 s para parecer causada pela pessoa, e não pelo computador ([Nielsen, NN/g](https://www.nngroup.com/articles/response-times-3-important-limits/)). Por isso o retorno visual de botões usa a duração rápida.

## Curvas

| Token | Comportamento | Use quando |
|---|---|---|
| `--ease-saida` | Começa rápido e freia | Algo aparece ou responde |
| `--ease-mola` | Passa um pouco do ponto e volta | Algo encaixa: ficha solta, quadro que abre |
| `--ease-entrada` | Começa devagar e acelera | Algo sai de cena |

## Regras

- **Sair é mais rápido que entrar.** O quadro abre em 420 ms e fecha em 170 ms: quem fecha já decidiu.
- **Hover só com mouse.** Movimentos de hover ficam dentro de `@media (hover: hover)`. No celular, o “hover” gruda depois do toque e deixava fichas presas no ar.
- **Uma coisa de cada vez.** Nada de vários elementos entrando ao mesmo tempo ao abrir uma tela.

## Reduzir movimento

Com “reduzir movimento” ligado no aparelho (`prefers-reduced-motion`), todas as durações caem para quase zero no CSS base. No código, use `movimentoReduzido()` antes de esperar o fim de uma animação:

```ts
import { movimentoReduzido } from '../design-system';

if (movimentoReduzido()) fechar();
else animarSaidaEDepois(fechar);
```

O conteúdo continua o mesmo; só o caminho até ele deixa de ser animado.
