---
titulo: Cuidar dos dados
ordem: 5
resumo: Como o sistema evita perder o que o grupo escreveu, e o que fazer antes de mudar a estrutura dos dados.
---

# Cuidar dos dados

O que o grupo escreve é o produto do trabalho. Mudança de visual ou de código nunca pode apagar isso.

## O que o sistema já faz

- **Salva sozinho**, 0,7 s depois da última mudança.
- **Salva na hora ao sair da aba**, ao trocar de app no celular ou ao fechar a página.
- **Tenta de novo** se a conexão falhar, sem descartar o que estava pendente.
- **Não sobrescreve o que a pessoa está editando** quando busca as mudanças dos colegas (a cada 45 s e ao voltar para a aba).
- **Lê dados antigos com valores padrão**: quando um campo novo é criado, quem já tinha um plano salvo recebe o valor padrão só nesse campo, e o resto fica como estava.
- **Marca a origem** de cada texto (IA, editado, manual), para ninguém confundir sugestão com decisão do grupo.
- **O stage não enxerga o banco de produção.** Testes de mudança nunca tocam nas respostas reais.

## Regras para quem muda o código

> **Faça:** ao criar um campo novo, dê a ele um valor padrão em `novoDisc()` ou `novoProjeto()` (`src/store/`). Dados antigos continuam abrindo.

> **Evite:** renomear ou apagar um campo que já existe no banco. Se for inevitável, leia o nome antigo e o novo por um tempo, e só depois remova.

- Remover uma função da tela não remove os dados dela. Exemplo: a rubrica saiu do fluxo, mas o que já estava salvo continua no banco.
- Mudanças de visual (temas, textos, layout) não tocam nos dados.
- Antes de qualquer mudança na estrutura do banco, faça uma cópia (veja [o guia do banco](../../banco.md)).

## Limitações conhecidas

- **Último a salvar vence.** Se duas pessoas editam o mesmo texto do projeto ao mesmo tempo, fica a última versão. Os textos de cada disciplina quase não têm esse risco, porque pela interface só a dona da disciplina edita.
- **O plano gratuito do Supabase não tem cópia de segurança para baixar.** A própria Supabase recomenda que projetos gratuitos exportem os dados regularmente ([documentação](https://supabase.com/docs/guides/database/backups)).
