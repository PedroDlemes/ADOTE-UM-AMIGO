// Site de adoção – complete os passos marcados com JS 1 a JS 6.
// Teste no navegador com o console aberto (F12).

const API = "https://dog.ceo/api";
const QUANTIDADE = 6;

// A Dog CEO só fornece fotos e raças: os demais dados vocês vão sortear.
const NOMES = ["Thor", "Mel", "Bidu", "Luna", "Paçoca", "Nina", "Bob", "Amora",
  "Fred", "Pipoca", "Max", "Maya", "Toby", "Jade", "Zeca", "Frida"];
const PORTES = ["pequeno", "médio", "grande"];

// Já pronto: atalho para buscar um elemento. Ex.: $("#status")
const $ = (seletor) => document.querySelector(seletor);

// Já pronta: avisa no console o que falta no HTML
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

// JS 1: consultar a API e retornar o campo "message".
// Parecido com buscarCachorro da loot box, mas recebe o caminho.
// - fetch(API + caminho) com tempo limite de 8 segundos
// - lance um erro se resposta.ok for falso ou status não for "success"
async function consultar(caminho) {
}

// JS 2: descobrir a raça pela URL da imagem (reaproveitem da loot box).
function nomeDaRaca(url) {
}

// JS 3: preencher o <select> #filtro-raca com as raças.
// - caminho: /breeds/list/all
// - a resposta é um objeto: { pug: [], hound: ["afghan", "basset"] }
// - use Object.entries para percorrer
// - crie opções com filtro.add(new Option(texto, valor))
// - valor de uma variação: "hound/afghan"; texto: "hound (afghan)"
// - a primeira opção deve ser "Todas as raças", com valor ""
async function preencherRacas() {
}

// JS 4: montar o cartão de um cão a partir do <template>.
// - copie: $("#modelo-cartao").content.cloneNode(true)
// - preencha com copia.querySelector(".cartao-nome").textContent = ...
// - sorteie a idade (1 a 10 anos) e o porte (PORTES)
// - na foto, preencha src e alt; use onerror para foto que não carregar
// - no clique de .botao-adotar: escreva o nome e a raça no value de
//   #cao-escolhido e leve a tela até o formulário (scrollIntoView)
// - retorne a cópia
function criarCartao(url, nome) {
}

// JS 5: buscar os cães e mostrar na página.
// - sem raça escolhida: /breeds/image/random/6
// - com raça: /breed/RAÇA/images/random/6
// - desabilite o botão e mostre "Procurando cães..." em #status
// - limpe #lista-caes com replaceChildren()
// - para cada URL, use criarCartao e lista.append(...)
// - não repita nomes na mesma busca
// - use try/catch/finally: mensagem clara em caso de erro
async function buscarCaes() {
}

// JS 6: receber o pedido de adoção.
// - evento.preventDefault() para a página não recarregar
// - sem cão escolhido, peça para escolher um (em #confirmacao)
// - com cão, mostre uma confirmação com o nome da pessoa e do cão
// - limpe o formulário com evento.target.reset()
function enviarPedido(evento) {
}

// Já pronto: liga os eventos e inicia a página
$("#formulario")?.addEventListener("submit", enviarPedido);
$("#botao-buscar")?.addEventListener("click", buscarCaes);

verificarHTML();
preencherRacas();
buscarCaes();
