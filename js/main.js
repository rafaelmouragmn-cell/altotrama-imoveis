const catalogo = document.querySelector("#catalogo");
const secaoImovel = document.querySelector("#imovel");
const estado = document.querySelector("#estado");
const busca = document.querySelector("#busca-imoveis");
const destaques = document.querySelector("#destaques");
const estadoDestaques = document.querySelector("#estado-destaques");

const camposBusca = ["finalidade", "tipo", "cidade"];
const etiquetasFinalidade = { comprar: "Venda", alugar: "Locação" };
const opcoesFinalidade = { comprar: "Comprar", alugar: "Alugar" };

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

function linkDoImovel(imovel) {
  return `detalhes.html?id=${encodeURIComponent(imovel.id)}`;
}

function formatarPreco(imovel) {
  const valor = moeda.format(imovel.preco);
  return imovel.finalidade === "alugar" ? `${valor}/mês` : valor;
}

function iniciarMenu() {
  const botao = document.querySelector(".menu-alternar");
  const menu = document.querySelector("#menu-principal");

  if (!botao || !menu) return;

  const telaEstreita = window.matchMedia("(max-width: 46rem)");

  function definirMenu(aberto) {
    botao.setAttribute("aria-expanded", String(aberto));
    menu.hidden = telaEstreita.matches && !aberto;
  }

  function ajustarMenu() {
    botao.hidden = !telaEstreita.matches;
    if (telaEstreita.matches && menu.contains(document.activeElement)) {
      botao.focus();
    }
    definirMenu(false);
  }

  botao.addEventListener("click", () => {
    definirMenu(menu.hidden);
  });

  botao.closest("header").addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && botao.getAttribute("aria-expanded") === "true") {
      definirMenu(false);
      botao.focus();
    }
  });

  telaEstreita.addEventListener("change", ajustarMenu);
  ajustarMenu();
}

function preencherBusca(imoveis) {
  for (const campo of camposBusca) {
    const select = busca.elements.namedItem(campo);
    const valores = new Set(imoveis.map((imovel) => imovel[campo]).filter(Boolean));
    const opcoes = campo === "finalidade"
      ? Object.keys(opcoesFinalidade).filter((valor) => valores.has(valor))
      : [...valores].sort((a, b) => a.localeCompare(b, "pt-BR"));

    for (const valor of opcoes) {
      const texto = campo === "finalidade" ? opcoesFinalidade[valor] : valor;
      const opcao = criarElemento("option", texto);
      opcao.value = valor;
      select.append(opcao);
    }

    select.disabled = opcoes.length === 0;
  }
}

function criarFoto(caminho, alt, carregamento = "lazy") {
  const foto = document.createElement("div");
  foto.className = "foto-imovel";

  const reserva = criarElemento("span", "Imagem indisponível");
  reserva.className = "foto-imovel-reserva";
  reserva.hidden = Boolean(caminho);
  foto.append(reserva);

  if (caminho) {
    const imagem = document.createElement("img");
    imagem.alt = alt;
    imagem.loading = carregamento;
    imagem.decoding = "async";
    imagem.addEventListener("error", () => {
      imagem.remove();
      reserva.hidden = false;
    }, { once: true });
    imagem.src = caminho;
    foto.append(imagem);
  }

  return foto;
}

function criarFotoDoImovel(imovel) {
  const foto = criarFoto(imovel.imagem, imovel.imagemAlt || imovel.titulo);
  foto.classList.add("card-foto");

  const etiqueta = etiquetasFinalidade[imovel.finalidade];
  if (etiqueta) {
    const rotulo = criarElemento("span", etiqueta);
    rotulo.className = "card-etiqueta";
    foto.append(rotulo);
  }

  return foto;
}

function mostrarDestaques(imoveis) {
  const selecionados = imoveis.filter((imovel) => imovel.destaque).slice(0, 3);

  for (const imovel of selecionados) {
    const item = document.createElement("li");
    const artigo = document.createElement("article");
    artigo.className = "card-imovel";

    const link = document.createElement("a");
    link.className = "card-link";
    link.href = linkDoImovel(imovel);

    const corpo = document.createElement("div");
    corpo.className = "card-corpo";

    const titulo = criarElemento("h3", imovel.titulo);
    const preco = criarElemento("p", formatarPreco(imovel));
    preco.className = "card-preco";

    const lista = document.createElement("ul");
    lista.className = "card-caracteristicas";
    lista.setAttribute("role", "list");
    const caracteristicas = [
      [imovel.quartos, "quarto", "quartos"],
      [imovel.banheiros, "banheiro", "banheiros"],
      [imovel.vagas, "vaga", "vagas"],
    ];

    for (const [total, singular, plural] of caracteristicas) {
      if (Number.isInteger(total)) {
        lista.append(criarElemento("li", `${total} ${total === 1 ? singular : plural}`));
      }
    }

    corpo.append(titulo, preco, lista);
    link.append(criarFotoDoImovel(imovel), corpo);
    artigo.append(link);
    item.append(artigo);
    destaques.append(item);
  }

  estadoDestaques.textContent = selecionados.length ? "" : "Nenhum imóvel em destaque no momento.";
}

function mostrarCatalogo(imoveis, parametros) {
  const filtros = camposBusca
    .map((campo) => [campo, parametros.get(campo)])
    .filter(([, valor]) => valor);
  const resultados = imoveis.filter((imovel) => filtros.every(([campo, valor]) => imovel[campo] === valor));

  document.querySelector("#limpar-filtros").hidden = filtros.length === 0;

  for (const [indice, imovel] of resultados.entries()) {
    const item = document.createElement("li");
    const artigo = document.createElement("article");
    const titulo = document.createElement("h2");
    const link = criarElemento("a", imovel.titulo);
    link.href = linkDoImovel(imovel);
    titulo.append(link);
    artigo.append(
      criarFoto(imovel.imagem, imovel.imagemAlt || imovel.titulo, indice === 0 ? "eager" : "lazy"),
      titulo,
      criarElemento("p", imovel.bairro),
      criarElemento("p", formatarPreco(imovel)),
    );
    item.append(artigo);
    catalogo.append(item);
  }

  if (resultados.length === 0) {
    estado.textContent = filtros.length
      ? "Nenhum imóvel corresponde aos filtros selecionados."
      : "Nenhum imóvel disponível no catálogo.";
    return;
  }

  estado.textContent = `${resultados.length} ${resultados.length === 1 ? "imóvel no catálogo" : "imóveis no catálogo"}.`;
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
    ["Preço fictício", formatarPreco(imovel)],
  ];

  for (const [rotulo, valor] of campos) {
    ficha.append(criarElemento("dt", rotulo), criarElemento("dd", valor));
  }

  const galeria = document.querySelector("#galeria-imovel");
  for (const foto of imovel.galeria ?? []) {
    const item = document.createElement("li");
    item.append(criarFoto(foto.src, foto.alt));
    galeria.append(item);
  }
  document.querySelector("#secao-galeria").hidden = galeria.children.length === 0;

  secaoImovel.hidden = false;
  estado.textContent = "Detalhes do imóvel carregados.";
}

async function carregarImoveis() {
  const parametros = new URLSearchParams(window.location.search);
  const id = parametros.get("id");
  const indicador = estadoDestaques || estado;

  if (secaoImovel && !id) {
    indicador.textContent = "Selecione um imóvel no catálogo para consultar os detalhes.";
    return;
  }

  indicador.textContent = "Carregando imóveis…";

  try {
    const resposta = await fetch("data/imoveis.json");
    if (!resposta.ok) {
      throw new Error(`Falha ao carregar o catálogo (HTTP ${resposta.status})`);
    }

    const imoveis = await resposta.json();

    if (destaques) {
      preencherBusca(imoveis);
      mostrarDestaques(imoveis);
      return;
    }

    if (catalogo) {
      mostrarCatalogo(imoveis, parametros);
      return;
    }

    const imovel = imoveis.find((registro) => registro.id === id);
    if (imovel) {
      mostrarImovel(imovel);
    } else {
      indicador.textContent = "Imóvel indisponível. Consulte os outros imóveis no catálogo.";
    }
  } catch {
    indicador.textContent = "Não foi possível carregar os imóveis. Tente recarregar a página.";
  }
}

iniciarMenu();

if (catalogo || secaoImovel || destaques) {
  carregarImoveis();
}
