# Revista: planejamento interdisciplinar

Protótipo acadêmico da disciplina Didática Fundamental (UnB). Sistema web para planejar o projeto interdisciplinar
"Energia, Trabalho e Território: das Máquinas Térmicas à Crise Climática" (2ª série do Ensino Médio): Física,
Geografia, História, Redação e Gramática/Literatura.

- Site: GitHub Pages (`npm run build`, publicado pelo workflow em `.github/workflows/deploy.yml`).
- Dados: Supabase gratuito. Rode `supabase/schema.sql` no SQL Editor e coloque a URL e a chave pública em `.env.production`
  (`VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`). Sem esses valores, o sistema roda em modo de demonstração (salva no navegador).
- Calendário: SEEDF 2026 (Portaria nº 1.300/2025). Conteúdos: guia de referência do grupo e PDF do projeto.

Protótipo sem dados pessoais. O login (perfil + senha única) é só uma barreira simbólica e a votação não é à prova de fraude.

## Documentação

- **Design system**: no próprio site, em `#ds` (abre sem login e pelo menu do perfil), ou em [`docs/design-system/`](docs/design-system/README.md).
- **Arquitetura**: [`docs/arquitetura.md`](docs/arquitetura.md).
- **Banco de dados, cópia de segurança e cuidados**: [`docs/banco.md`](docs/banco.md).
- **Testes**: [`docs/design-system/qualidade/testes.md`](docs/design-system/qualidade/testes.md). Em resumo:

```bash
npx vite build --mode demo --outDir /tmp/demo && npx vite preview --outDir /tmp/demo --port 4173
python3 tests/e2e/regressao.py          # Chromium, 7 larguras de tela
xvfb-run -a /usr/bin/python3.12 -I tests/e2e/webkit_fumaca.py   # motor do Safari
python3 tests/e2e/contraste.py          # contraste das cores (WCAG)
```


## Stage (ambiente de teste) e produção

| Ambiente | Branch | Endereço | Dados |
|---|---|---|---|
| Produção | `main` | https://juuliocesarp.github.io/planejamento-aula/ | Supabase (respostas reais do grupo) |
| Stage | `staging` | https://juuliocesarp.github.io/planejamento-aula/stage/ | Modo demonstração: fica só no navegador de quem testa |

Fluxo: as mudanças entram primeiro em `staging`, são testadas e aprovadas no endereço `/stage/` (UAT) e só depois são levadas para `main` com `git merge staging`.
O stage é gerado sem as chaves do Supabase (`--mode stage`), então não consegue ler nem alterar o banco de produção, e usa chaves próprias no navegador (prefixo `stage:`).
