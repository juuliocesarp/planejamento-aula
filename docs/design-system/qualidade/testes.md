---
titulo: Testes
ordem: 4
resumo: Como rodar os testes automáticos, em que telas e navegadores, e o que ainda precisa de gente.
---

# Testes

## Preparar

```bash
npm ci
npx vite build --mode demo --outDir /tmp/demo
npx vite preview --outDir /tmp/demo --port 4173
```

O build de demonstração não usa o banco: tudo fica no navegador. Os testes nunca tocam nos dados do grupo.

## Suíte de regressão (Chromium)

```bash
pip install playwright && python3 -m playwright install chromium
python3 tests/e2e/regressao.py              # tudo
python3 tests/e2e/regressao.py telas ds     # só alguns grupos
```

| Grupo | O que confere |
|---|---|
| `telas` | Login e as sete telas em 360, 390, 768, 1024, 1366, 1440 e 2560 px, sem estouro horizontal e sem erro de JavaScript |
| `arrastar` | Arrastar com mouse (a ficha levanta e encaixa), com o dedo (segurando) e a alternativa por botão |
| `camadas` | “?” abre a revista sem selecionar; Esc e voltar fecham uma camada por vez; rolagem dentro do quadro; ampliar; foco volta ao lugar |
| `revista` | Página dupla no computador, uma página no celular, setas e teclado |
| `apresentacao` | Slides, Home/End, nomes das fases sem corte, Esc |
| `documento` | Documento para imprimir abre e o voltar do celular retorna |
| `ds` | Todas as páginas desta documentação com título, exemplos e links válidos; busca; gaveta no celular |
| `temas` | Os três temas nos modos claro e escuro |
| `movimento` | “Reduzir movimento” desliga as animações |

As capturas de tela ficam em `/tmp/regressao/`. O script sai com erro se algum passo falhar.

## Motor do Safari (WebKit)

```bash
sudo apt install gir1.2-webkit2-4.1 python3-gi python3-gi-cairo xvfb
xvfb-run -a /usr/bin/python3.12 -I tests/e2e/webkit_fumaca.py
```

Abre o login, entra, abre e fecha um quadro, a visão geral e esta documentação, em 1280 e 390 px, conferindo estouro e erros. Use o Python do sistema que tem o módulo `gi`.

## Contraste

Os números da página [Cores](../fundamentos/cores.md) saem do navegador: o script lê os tokens calculados em cada tema e modo e aplica a fórmula da WCAG.

```bash
python3 tests/e2e/contraste.py
```

Ele imprime a tabela pronta para colar na página e avisa os pares abaixo de 4,5:1. Rode de novo sempre que mudar uma cor.

## O que ainda precisa de gente

| Navegador ou aparelho | Por quê |
|---|---|
| Safari no iPhone | O WebKitGTK tem o mesmo motor, mas não a interface do iOS (barra de endereço, gestos, teclado) |
| Firefox | O Firefox não pôde ser instalado no ambiente de testes automáticos |
| Leitor de tela | VoiceOver ou TalkBack, percorrendo uma aula do começo ao fim |
| Telão da escola | Apresentação e quadro ampliado a alguns metros de distância |

## Quando rodar

Antes de pedir aprovação de qualquer mudança no stage. O checklist completo está em [Como contribuir](../comece-aqui/como-contribuir.md).
