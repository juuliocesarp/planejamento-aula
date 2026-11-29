# Banco de dados

O banco fica no Supabase (PostgreSQL), no plano gratuito. A estrutura completa está em `supabase/schema.sql`; rodar o arquivo de novo é seguro (usa `if not exists` e `create or replace`).

## Tabelas

| Tabela | Conteúdo | Quem acessa |
|---|---|---|
| `docs` | Um documento JSON por chave: `disc:fis`, `disc:geo`, `disc:his`, `disc:red`, `disc:gl`, `projeto` e `frentes` | Qualquer perfil logado lê e grava (regras de acesso no banco) |
| `propostas` | Propostas da votação (justificativa e objetivos), uma por pessoa e por campo | Ninguém acessa direto; só pelas funções |
| `votos` | Um voto por pessoa e por campo | Ninguém acessa direto; só pelas funções |

Funções da votação: `minha_proposta`, `salvar_proposta`, `propostas_outros` (sem o autor), `meu_voto`, `votar` (não deixa votar na própria proposta) e `resultado` (a contagem só aparece quando os 5 votaram ou depois de 23/11/2026, 14h).

`perfil_atual()` identifica a pessoa pelo e-mail interno do login (`julio@example.com` e assim por diante) e é a base de todas as regras de acesso.

## Como os dados são salvos

- O sistema grava o documento inteiro de uma chave (`upsert`) com quem alterou e quando (`atualizado_por`, `atualizado_em`).
- A gravação acontece 0,7 s depois da última mudança, ao esconder a aba e ao fechar a página. Falhou? Tenta de novo a cada 4 s.
- Ao ler, o sistema completa campos que faltam com valores padrão (`novoDisc()` e `novoProjeto()` em `src/store/`). Por isso campos novos não quebram planos antigos.

## Regras para mudar a estrutura

1. **Faça uma cópia antes** (veja abaixo).
2. **Só acrescente.** Campo novo dentro do JSON precisa de valor padrão no código.
3. **Não renomeie nem apague** um campo que já tem dados. Se for preciso, o código lê o nome antigo e o novo por um tempo, e o antigo só sai depois.
4. **Mudança visual não toca no banco.** Temas, textos e layout não mudam dados.
5. **Teste no stage**, que não tem acesso ao banco de produção.

## Cópia de segurança

O plano gratuito do Supabase não oferece cópias para baixar. A própria Supabase recomenda que projetos gratuitos exportem os dados regularmente com o comando `db dump` da CLI e guardem a cópia fora da plataforma ([documentação de backups](https://supabase.com/docs/guides/database/backups)).

Duas formas de exportar:

**Pela CLI (cópia completa):**

```bash
npx supabase db dump --db-url "<endereço de conexão do painel>" -f backup-estrutura.sql
npx supabase db dump --db-url "<endereço de conexão do painel>" -f backup-dados.sql --data-only
```

O endereço de conexão está no painel do Supabase, em **Connect**. Ele contém a senha do banco: não cole em lugar público e não coloque no repositório.

**Pelo editor SQL do painel (só o planejamento):**

```sql
select chave, dados, atualizado_por, atualizado_em from public.docs order by chave;
```

Exporte o resultado e guarde o arquivo junto dos materiais do grupo.

## Limitações conhecidas

- **Último a salvar vence.** O texto oficial do projeto (`projeto`) pode ser editado por qualquer pessoa; se duas editarem ao mesmo tempo, fica a última versão. Os documentos das disciplinas só são editados, pela interface, pela dona da disciplina (o banco aceita gravação de qualquer perfil logado).
- **Sem histórico de versões.** O banco guarda só a versão atual de cada documento.
