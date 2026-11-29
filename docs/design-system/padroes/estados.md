---
titulo: Estados da tela
ordem: 4
resumo: O que mostrar quando não há nada, quando algo está carregando, salvando ou deu errado.
---

# Estados da tela

## Vazio

Uma tela vazia é um convite para agir. Diga o que falta e onde começar.

<!-- exemplo: vazio -->

| Onde | Texto |
|---|---|
| Avaliação sem itens | Nenhuma avaliação ainda. Use “+ Adicionar avaliação” abaixo. |
| Estante vazia | Tudo está no calendário. Para tirar um conteúdo, arraste-o de volta para cá. |
| Semana sem conteúdo | Solte um conteúdo aqui |
| Votação sem propostas | Nenhum colega enviou proposta ainda. Combinem pelo WhatsApp. |

## Carregando

- O planejamento mostra “Carregando o planejamento…” enquanto busca os dados.
- Partes carregadas sob demanda (revista, apresentação, documento, esta documentação) mostram “Abrindo…” por uma fração de segundo.
- Nada de esqueleto animado para esperas menores que 1 segundo: o pisca-pisca chama mais atenção que a espera.

## Salvando

O sistema salva sozinho, menos de 1 segundo depois da última mudança. O menu do perfil mostra **Salvando…** ou **Tudo salvo**. Em cada aula: “Tudo é salvo automaticamente.”

## Erro

| Situação | Texto | O que o sistema faz |
|---|---|---|
| Sem conexão ao salvar | Não foi possível salvar agora. Vou tentar de novo. | Guarda a mudança e tenta de novo a cada 4 segundos |
| Sessão vencida | Sessão expirada. Entre de novo. | Volta para o login |
| Senha errada | Senha incorreta. | Mantém o perfil escolhido |

Erros ficam num alerta fixo (`role="alert"`) até se resolverem. Nunca num aviso rápido que some.
