const catalogo = document.querySelector("#catalogo");
const secaoImovel = document.querySelector("#imovel");
const estado = document.querySelector("#estado");

const moeda = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

function criarElemento(tag, texto) {
  const elemento = document.createElement(tag);
  elemento.textContent = texto;
  return elemento;
}

function mostrarCatalogo(imoveis) {
  for (const imovel of imoveis) {
    const item = document.createElement("li");
    const artigo = document.createElement("article");
    const titulo = document.createElement("h2");
    const link = criarElemento("a", imovel.titulo);
    link.href = `detalhes.html?id=${encodeURIComponent(imovel.id)}`;
    titulo.append(link);
    artigo.append(
      titulo,
      criarElemento("p", imovel.bairro),
      criarElemento("p", moeda.format(imovel.preco)),
    );
    item.append(artigo);
    catalogo.append(item);
  }

  estado.textContent = imoveis.length === 0
    ? "Nenhum imóvel disponível no catálogo."
    : `${imoveis.length} ${imoveis.length === 1 ? "imóvel no catálogo" : "imóveis no catálogo"}.`;
}

function mostrarImovel(imovel) {
  document.querySelector("#titulo").textContent = imovel.titulo;
  document.querySelector("#descricao-imovel").textContent = imovel.descricao;
  document.title = `${imovel.titulo} | AltoTrama Imóveis`;

  const ficha = document.querySelector("#ficha-imovel");
  const campos = [
    ["Tipo", imovel.tipo],
    ["Endereço fictício", `${imovel.endereco}, ${imovel.bairro}`],
    ["Área", `${imovel.area} m²`],
    ["Quartos", imovel.quartos],
    ["Preço fictício", moeda.format(imovel.preco)],
  ];

  for (const [rotulo, valor] of campos) {
    ficha.append(criarElemento("dt", rotulo), criarElemento("dd", valor));
  }

  secaoImovel.hidden = false;
  estado.textContent = "Detalhes do imóvel carregados.";
}

async function carregarImoveis() {
  const id = new URLSearchParams(window.location.search).get("id");

  if (secaoImovel && !id) {
    estado.textContent = "Selecione um imóvel no catálogo para consultar os detalhes.";
    return;
  }

  estado.textContent = "Carregando imóveis…";

  try {
    const resposta = await fetch("data/imoveis.json");
    if (!resposta.ok) {
      throw new Error(`Falha ao carregar o catálogo (HTTP ${resposta.status})`);
    }

    const imoveis = await resposta.json();

    if (catalogo) {
      mostrarCatalogo(imoveis);
      return;
    }

    const imovel = imoveis.find((registro) => registro.id === id);
    if (imovel) {
      mostrarImovel(imovel);
    } else {
      estado.textContent = "Imóvel indisponível. Consulte os outros imóveis no catálogo.";
    }
  } catch {
    estado.textContent = "Não foi possível carregar os imóveis. Tente recarregar a página.";
  }
}

if (catalogo || secaoImovel) {
  carregarImoveis();
}
