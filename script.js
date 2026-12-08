
// Site de adoção – JavaScript

const API = "https://dog.ceo/api";
const QUANTIDADE = 6;

const NOMES = ["Thor", "Mel", "Bidu", "Luna", "Paçoca", "Nina", "Bob", "Amora",
  "Fred", "Pipoca", "Max", "Maya", "Toby", "Jade", "Zeca", "Frida"];

const PORTES = ["pequeno", "médio", "grande"];

const $ = (seletor) => document.querySelector(seletor);


// Verifica se os elementos do HTML existem
function verificarHTML() {
  const obrigatorios = ["#filtro-raca", "#botao-buscar", "#status", "#lista-caes",
    "#modelo-cartao", "#formulario", "#cao-escolhido", "#nome-adotante", "#confirmacao"];

  const doCartao = [".cartao", ".cartao-foto", ".cartao-nome", ".cartao-raca",
    ".cartao-idade", ".cartao-porte", ".botao-adotar"];

  for (const seletor of obrigatorios) {
    if (!$(seletor)) console.warn(`Elemento ${seletor} não encontrado no HTML.`);
  }

  const modelo = $("#modelo-cartao");

  if (!modelo) return;

  if (!modelo.content) {
    console.warn("#modelo-cartao precisa ser uma tag <template>.");
    return;
  }

  for (const seletor of doCartao) {
    if (!modelo.content.querySelector(seletor)) {
      console.warn(`Elemento ${seletor} não encontrado dentro do <template>.`);
    }
  }
}


// JS 1: consultar a API
async function consultar(caminho) {
  const resposta = await fetch(API + caminho, {
    signal: AbortSignal.timeout(8000)
  });

  if (!resposta.ok) {
    throw new Error("Erro ao consultar a API.");
  }

  const dados = await resposta.json();

  if (dados.status !== "success") {
    throw new Error("A API não conseguiu encontrar os dados.");
  }

  return dados.message;
}


// JS 2: descobrir a raça pela URL
function nomeDaRaca(url) {
  const partes = url.split("/");
  const identificacao = partes[4];

  const racas = identificacao.split("-");

  if (racas.length === 1) {
    return racas[0];
  }

  return `${racas[0]} (${racas.slice(1).join(" ")})`;
}


// JS 3: preencher o filtro de raças
async function preencherRacas() {
  const filtro = $("#filtro-raca");

  try {
    const racas = await consultar("/breeds/list/all");

    for (const [raca, variacoes] of Object.entries(racas)) {

      if (variacoes.length === 0) {
        filtro.add(new Option(raca, raca));
      } else {
        for (const variacao of variacoes) {
          filtro.add(new Option(
            `${raca} (${variacao})`,
            `${raca}/${variacao}`
          ));
        }
      }
    }

  } catch (erro) {
    console.error(erro);
    $("#status").textContent = "Não foi possível carregar as raças.";
  }
}


// JS 4: criar o cartão de um cão
function criarCartao(url, nome) {
  const copia = $("#modelo-cartao").content.cloneNode(true);

  const cartao = copia.querySelector(".cartao");
  const foto = copia.querySelector(".cartao-foto");

  const raca = nomeDaRaca(url);
  const idade = Math.floor(Math.random() * 10) + 1;
  const porte = PORTES[Math.floor(Math.random() * PORTES.length)];

  copia.querySelector(".cartao-nome").textContent = nome;
  copia.querySelector(".cartao-raca").textContent = `Raça: ${raca}`;
  copia.querySelector(".cartao-idade").textContent = `Idade: ${idade} anos`;
  copia.querySelector(".cartao-porte").textContent = `Porte: ${porte}`;

  foto.src = url;
  foto.alt = `Foto de ${nome}, raça ${raca}`;

  foto.onerror = () => {
    foto.alt = `Não foi possível carregar a foto de ${nome}`;
  };

  const botao = copia.querySelector(".botao-adotar");

  botao.addEventListener("click", () => {
    $("#cao-escolhido").value = `${nome} - ${raca}`;

    $("#adocao").scrollIntoView({
      behavior: "smooth"
    });
  });

  return copia;
}


// JS 5: buscar os cães e mostrar na página
async function buscarCaes() {
  const botao = $("#botao-buscar");
  const status = $("#status");
  const lista = $("#lista-caes");
  const filtro = $("#filtro-raca");

  botao.disabled = true;
  status.textContent = "Procurando cães...";

  lista.replaceChildren();

  try {
    const racaEscolhida = filtro.value;

    let caminho = `/breeds/image/random/${QUANTIDADE}`;

    if (racaEscolhida !== "") {
      caminho = `/breed/${racaEscolhida}/images/random/${QUANTIDADE}`;
    }

    const imagens = await consultar(caminho);

    const nomesUsados = [];

    for (const url of imagens) {

      let nome;

      do {
        nome = NOMES[Math.floor(Math.random() * NOMES.length)];
      } while (nomesUsados.includes(nome));

      nomesUsados.push(nome);

      const cartao = criarCartao(url, nome);

      lista.append(cartao);
    }

    status.textContent = `${imagens.length} cães encontrados!`;

  } catch (erro) {
    console.error(erro);

    status.textContent = "Não foi possível carregar os cães. Tente novamente.";
  } finally {
    botao.disabled = false;
  }
}


// JS 6: receber o pedido de adoção
function enviarPedido(evento) {
  evento.preventDefault();

  const cao = $("#cao-escolhido").value;
  const nome = $("#nome-adotante").value.trim();
  const confirmacao = $("#confirmacao");

  if (cao === "") {
    confirmacao.textContent = "Escolha um cão antes de enviar o pedido.";
    return;
  }

  confirmacao.textContent = `Obrigado, ${nome}! Seu pedido de adoção para ${cao} foi registrado com sucesso!`;

  evento.target.reset();
}


// Liga os eventos e inicia a página
$("#formulario")?.addEventListener("submit", enviarPedido);
$("#botao-buscar")?.addEventListener("click", buscarCaes);

verificarHTML();
preencherRacas();
buscarCaes();
