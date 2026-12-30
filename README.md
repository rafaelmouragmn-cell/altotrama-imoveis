# altotrama-imoveis

Site demonstrativo da AltoTrama Imóveis, imobiliária fictícia criada pela agência RumoTela para seu portfólio. Todos os imóveis, endereços, valores e dados de contato são fictícios.

## Como executar localmente

Na pasta do projeto, execute o comando abaixo com Python 3:

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

Em sistemas sem o lançador `py`, use `python3 -m http.server 8000 --bind 127.0.0.1`.

Abra [o site local](http://127.0.0.1:8000/). A home e o catálogo usam `fetch` para ler o JSON e precisam ser abertos pelo servidor HTTP local. Para encerrar o servidor, pressione `Ctrl+C` no terminal.

## Organização

| Caminho | Finalidade |
| --- | --- |
| `index.html` | Página inicial |
| `imoveis.html` | Catálogo de imóveis |
| `detalhes.html?id=...` | Ficha do imóvel identificado pelo parâmetro `id` |
| `sobre.html` e `contato.html` | Apresentação e contato demonstrativo |
| `css/style.css` e `css/home.css` | Identidade visual, base compartilhada e layout da página inicial |
| `js/main.js` e `data/imoveis.json` | Leitura e apresentação do catálogo fictício |
| `assets/` | Imagens arquitetônicas ilustrativas, logo e fontes locais |
| `docs/briefing.md` e `AGENTS.md` | Escopo e orientações para o projeto |

## Catálogo e destaques

A busca da home envia `finalidade`, `tipo` e `cidade` como parâmetros de URL para `imoveis.html`. O catálogo combina os filtros preenchidos.

A home exibe até três imóveis marcados com `"destaque": true` em `data/imoveis.json`, na ordem do arquivo. Os cards usam a capa definida em `imagem` e o texto alternativo em `imagemAlt`. Na ficha, `galeria` guarda a sequência de fotos em entradas com `src` e `alt`, começando pela capa. As imagens dos imóveis são ilustrativas e geradas por IA.
