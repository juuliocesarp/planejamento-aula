---
titulo: Avisos
ordem: 5
resumo: Alerta, nota, lembrete e aviso rápido (toast): qual usar e como escrever.
---

# Avisos

<!-- exemplo: avisos -->

| Peça | Classe | Use quando | Some sozinho? |
|---|---|---|---|
| Alerta | `.alerta` | Algo precisa de atenção ou de uma decisão agora (confirmações, erros) | Não |
| Nota | `.nota-ok` | Uma informação que tranquiliza ou explica uma regra | Não |
| Lembrete | `.lembrete` | Algo ficou para trás (conteúdo da semana fora de todas as aulas); pode ser fechado | Ao fechar |
| Aviso rápido | `.toast` | Confirmar que uma ação deu certo | Sim, em 3,5 s |

## Aviso rápido (toast)

<!-- exemplo: toast -->

- Aparece embaixo, no centro, em vidro, e some em 3,5 segundos.
- Usa `role="status"`: leitores de tela anunciam sem tirar o foco do lugar.
- Só confirma o que **deu certo**. Erro nunca vai em toast, porque some antes de a pessoa ler.

## Como escrever

- **Diga o que aconteceu**, com o mesmo verbo do botão: “Conteúdo devolvido para a estante.”
- **Erro diz o que houve e o que fazer:** “Não foi possível salvar agora. Vou tentar de novo.”
- **Sem pedir desculpas e sem culpar a pessoa.**

> **Faça:** “Trocar a metodologia substitui os momentos atuais.”

> **Evite:** “Atenção! Tem certeza que deseja continuar?” A frase não diz o que vai acontecer.
