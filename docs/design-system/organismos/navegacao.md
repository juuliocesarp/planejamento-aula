---
titulo: Navegação
ordem: 4
resumo: Topo de vidro, etapas que descem para a barra de baixo no celular e o que pegamos (e melhoramos) do Material Design.
---

# Navegação

## Topo

Barra de vidro presa no alto: nome do projeto, “Visão geral do projeto” e o menu do perfil (tema, modo, design system e sair).

## Etapas

As seis etapas do plano são um processo com ordem: Recorte, Objetivos, Conteúdos e aulas, Avaliação, Justificativa, Documento.

<!-- exemplo: navegacao -->

| Tela | Onde ficam | Rótulos |
|---|---|---|
| Acima de 760 px | Logo abaixo do topo, de vidro | Nome completo |
| Até 760 px | Barra de vidro fixa embaixo, perto do polegar | Nome curto (“Aulas”, “Justific.”) e número |

A etapa atual é marcada com `aria-current="step"` e, no Escolar, aparece como se fosse escrita a canetão preto.

## Comparação com o Material Design

O Material Design 3 recomenda barra de navegação embaixo para 3 a 5 destinos em telas compactas e trilho lateral em telas grandes ([Android Developers](https://developer.android.com/design/ui/mobile/guides/layout-and-content/layout-and-nav-patterns)). Seguimos a mesma ideia, com ajustes para este sistema:

| Ponto | Material Design 3 | Aqui |
|---|---|---|
| Quantidade | 3 a 5 destinos na barra | 6 etapas, com rótulos curtos e números para caber em 360 px |
| Ordem | Destinos sem ordem | Números mostram que é um processo |
| Telas grandes | Trilho lateral | Etapas no topo, para deixar a largura para o calendário |
| Fundo | Cor sólida | Vidro: o conteúdo continua visível por trás |
| Voltar do celular | Volta de tela | Fecha primeiro janelas e menus abertos ([Camadas](../padroes/camadas.md)) |

## Na documentação

Esta página usa outro padrão, pensado para leitura longa:

- Índice lateral sempre visível, com a página atual marcada a marca-texto.
- Busca instantânea (`/` ou `Ctrl K`) nos títulos e no texto, navegável pelo teclado.
- “Nesta página”, marcando a seção que está na tela.
- Anterior e próxima no fim de cada página e, no celular, numa barra de vidro embaixo com o índice a um toque.
- Endereço próprio para cada seção (`#ds/pagina/secao`).

> **Faça:** mantenha os rótulos de navegação curtos e iguais aos títulos das telas.

> **Evite:** esconder a navegação principal num menu ☰ quando ela cabe na tela. O que não se vê não é usado.
