# altotrama-imoveis

Site demonstrativo da AltoTrama Imóveis, imobiliária fictícia criada pela agência RumoTela para seu portfólio. Todos os imóveis, endereços, valores e dados de contato são fictícios.

## Como executar localmente

Na pasta do projeto, execute o comando abaixo com Python 3:

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

Em sistemas sem o lançador `py`, use `python3 -m http.server 8000 --bind 127.0.0.1`.

Abra [o site local](http://127.0.0.1:8000/). O catálogo usa `fetch` para ler o JSON e precisa ser aberto pelo servidor HTTP local. Para encerrar o servidor, pressione `Ctrl+C` no terminal.

## Organização

| Caminho | Finalidade |
| --- | --- |
| `index.html` | Página inicial |
| `imoveis.html` | Catálogo de imóveis |
| `detalhes.html?id=...` | Ficha do imóvel identificado pelo parâmetro `id` |
| `sobre.html` e `contato.html` | Apresentação e contato demonstrativo |
| `css/style.css` | Identidade visual e base responsiva |
| `js/main.js` e `data/imoveis.json` | Leitura e apresentação do catálogo fictício |
| `assets/` | Pastas reservadas para imagens, logos e ícones |
| `docs/briefing.md` e `AGENTS.md` | Escopo e orientações para o projeto |
