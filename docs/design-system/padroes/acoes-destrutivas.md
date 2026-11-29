---
titulo: Ações que apagam
ordem: 3
resumo: Como confirmar uma ação que apaga ou substitui algo, sem janelas a mais e sem “Tem certeza?”.
---

# Ações que apagam

Limpar o calendário, trocar o ponto de partida, trocar a metodologia de uma aula: ações que apagam ou substituem o que a pessoa fez.

<!-- exemplo: confirmacao -->

## O padrão

1. O botão que inicia é `perigo` e termina com reticências: **Limpar…**
2. A confirmação aparece **no mesmo lugar**, num alerta, e não numa janela nova.
3. O alerta diz **o que vai acontecer** e **se dá para desfazer**.
4. Os botões dizem o que fazem: **Limpar só o 3º bimestre**, **Limpar tudo (todos os bimestres)**, **Cancelar**.
5. A opção mais destrutiva é `perigo-forte`. A mais segura vem antes.

## Exemplos no sistema

| Onde | Texto do alerta | Botões |
|---|---|---|
| Conteúdos e aulas | Limpar devolve os conteúdos para a estante e zera as aulas. Não dá para desfazer. | Limpar só o 3º bimestre · Limpar tudo (todos os bimestres) · Cancelar |
| Recorte | Trocar para “Plano de referência” reorganiza o calendário e apaga as aulas editadas. | Trocar e apagar aulas · Manter como está |
| Aula | Trocar a metodologia substitui os momentos atuais pelo modelo de “Ensino por investigação”. | Trocar os momentos · Manter os momentos |
| Sugestão da IA | O que fazer com as aulas que já têm conteúdo? | Preencher só as vazias · Substituir todas · Cancelar |

> **Faça:** ofereça a opção que preserva o trabalho (“Preencher só as vazias”) antes da que substitui.

> **Evite:** “Tem certeza?” com “Sim” e “Não”. A pessoa confirma sem ler.

## Quando não precisa confirmar

- Ações que se desfazem com um toque (desmarcar, devolver um conteúdo para a estante).
- Ações que só mudam a vista (trocar de aba, de tema).

Para essas, basta um [aviso rápido](../moleculas/avisos.md) dizendo o que mudou.
