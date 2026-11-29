---
titulo: Usabilidade
ordem: 3
resumo: Avaliação do sistema com as 10 heurísticas de Nielsen e os princípios de Norman, com o que foi corrigido e o que fica para depois.
---

# Usabilidade

Avaliação heurística feita em novembro de 2026, sobre o tema Escolar, no computador e no celular. A avaliação heurística compara a interface com princípios conhecidos para achar problemas de uso ([NN/g](https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/)). Ela complementa, mas não substitui, ver professores usando o sistema.

Legenda: **Atende** · **Corrigido** (nesta rodada) · **A melhorar** (registrado para depois).

## As 10 heurísticas de Nielsen

Fonte das heurísticas: [Nielsen, NN/g](https://www.nngroup.com/articles/ten-usability-heuristics/).

| # | Heurística | O que observamos | Situação |
|---|---|---|---|
| 1 | Visibilidade do estado do sistema | O salvamento só aparecia dentro do menu do perfil. Agora “Salvo / Salvando… / Não salvo” fica no topo. Etapa atual marcada; barras mostram quanto falta. | Corrigido |
| 2 | Correspondência com o mundo real | A sala de aula como metáfora: quadro, canetão, giz, ímã, cortiça. Vocabulário da escola (semana, aula, momento) e glossário em [Escrita](escrita.md). | Atende |
| 3 | Controle e liberdade | Esc e o voltar do celular fecham só a camada de cima; Cancelar em toda confirmação; “Voltar à sugestão original” nas aulas. “Limpar” não tem desfazer. | Atende; desfazer o “Limpar” fica **a melhorar** |
| 4 | Consistência e padrões | Mesmos verbos no botão e no aviso; ✦ para toda ação da IA; reticências em botões que pedem confirmação. Botões de confirmação que diziam só “Trocar” agora dizem o que fazem. | Corrigido |
| 5 | Prevenção de erros | Confirmação no lugar para o que apaga, com a opção segura primeiro; “Continuar” desativado até escolher o ponto de partida; pontos passando de 10 aparecem em vermelho. | Atende |
| 6 | Reconhecer em vez de lembrar | Etapas sempre visíveis; disciplina no cabeçalho da aula; o “?” explica cada metodologia sem tirar a pessoa da lista. | Atende |
| 7 | Flexibilidade e eficiência | Arrastar ou usar botão; atalhos de teclado na revista, na apresentação e na documentação; “IA: sugerir tudo” para quem quer começar rápido. | Atende |
| 8 | Estética e minimalismo | Textos cortados pela metade sem perder informação; prós e contras recolhidos; dica que repetia a tela removida das fichas. | Corrigido |
| 9 | Reconhecer e se recuperar de erros | Mensagens dizem o que houve e o que o sistema fará (“Vou tentar de novo”). Erros ficam fixos, nunca em aviso que some. | Atende |
| 10 | Ajuda e documentação | A revista pedagógica explica cada metodologia e forma de avaliação no contexto. Não há uma ajuda geral do sistema para professores. | Atende em parte; **a melhorar** |

## Os princípios de Norman

Fonte: *The Design of Everyday Things*, edição revista ([Norman, 2013](https://en.wikipedia.org/wiki/The_Design_of_Everyday_Things)).

| Princípio | No sistema | Situação |
|---|---|---|
| Significantes | Ímã e sombra dizem “pode pegar”; canetão diz “pode clicar”; ✦ diz “é da IA”. Em telas de toque não há hover, por isso a ficha da estante também tem o botão “Colocar no calendário…”. | Atende |
| Affordances | Fichas arrastáveis, quadros que fecham ao tocar fora, revista que vira ao deslizar. | Atende |
| Mapeamento | Etapas na ordem do trabalho; no celular, embaixo, perto do polegar; setas da revista nos lados da página. | Atende |
| Retorno (feedback) | Ficha levanta ao ser pega e encaixa ao soltar; aviso rápido confirma; estado do salvamento no topo. | Corrigido (salvamento) |
| Restrições | Só a dona da disciplina edita; aula de outra disciplina abre em modo leitura; o 3º bimestre fica sempre no plano. | Atende |
| Modelo conceitual | Sala de aula para planejar, revista para explicar, vidro para a ferramenta. As três metáforas não se misturam. | Atende |
| Descoberta | O arraste no celular (segurar) não é óbvio. Mitigado: a estante diz “segure e arraste” e oferece o botão. | Atende em parte |

## Problemas encontrados e corrigidos nesta rodada

| Problema | Onde | Correção |
|---|---|---|
| `<select>` com opção longa alargava a tela do celular | Avaliação | Grades com `minmax(0, 1fr)` e campos com `max-width: 100%` |
| Menus de vidro não desfocavam a página atrás (o filtro do topo isolava o desfoque) | Menu do perfil, busca | Vidro do topo num pseudo-elemento (`.vidro-atras`) |
| Menu “Ver outras disciplinas” ocupava a tela inteira no celular | Conteúdos e aulas | Removido o estilo fixo que sobrepunha as margens |
| Hover deixava fichas “presas no ar” depois do toque | Celular e tablet | Movimento de hover só com `@media (hover: hover)` |
| ✕ das fichas com 11 px de área de toque | Avaliação, aulas | Área de toque de 24 × 24 px |
| Cores abaixo de 4,5:1 como texto | Física (3 temas), perigo (Revista), IA (Sóbrio), borda de campos | Cores escurecidas; veja [Cores](../fundamentos/cores.md) |
| Nomes de fases curtas cortados no slide | Apresentação | Largura mínima por fase |
| Mudanças podiam se perder ao trocar de app no celular | Todo o sistema | Salvamento imediato ao esconder a aba |
| Estado do salvamento escondido | Topo | Indicador sempre visível |

## A melhorar depois

| Ideia | Heurística ou princípio | Por quê ainda não |
|---|---|---|
| Desfazer “Limpar” por alguns segundos | 3, controle e liberdade | Exige guardar uma cópia do estado anterior; hoje a confirmação já avisa que não dá para desfazer |
| Página curta de ajuda para professores (“como planejar uma semana”) | 10, ajuda | Esta documentação é técnica; a ajuda para quem planeja precisa de outro tom |
| Teste com professores usando o sistema de verdade | Todas | Avaliação heurística acha problemas prováveis; só o uso real confirma |
| Mover fichas por teclado entre semanas com saltos de semana em semana | 7, eficiência | Hoje o teclado move a ficha por pixels; os botões resolvem a tarefa |
