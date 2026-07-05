class Movimentacao {

    constructor(descricao, valor, tipo, categoria, data) {
        //This = A descrição desta movimentação.
        this.descricao = descricao;
        this.valor = Number(valor);
        this.tipo = tipo;
        this.categoria = categoria;
        this.data = data;

    }

}

let movimentacoes = [];


const formulario = document.querySelector("form");

const descricaoInput = document.querySelector("#descricao");
const valorInput = document.querySelector("#valor");
const tipoInput = document.querySelector("#tipo");
const categoriaInput = document.querySelector("#categoria");
const dataInput = document.querySelector("#data");
const listaMovimentacoes = document.querySelector("#listaMovimentacoes");

const saldoElemento = document.querySelector("#saldo");
const receitasElemento = document.querySelector("#receitas");
const despesasElemento = document.querySelector("#despesas");

function adicionarmovimentacao(event) {
    event.preventDefault(); //Evita que o navegador recarrege a página 

    //Capturando os valores 
    const descricao = descricaoInput.value;
    const valor = valorInput.value;
    const tipo = tipoInput.value;
    const categoria = categoriaInput.value;
    const data = dataInput.value;

    const movimentacao = new Movimentacao(
        descricao,
        valor,
        tipo,
        categoria,
        data
    );

    movimentacoes.push(movimentacao);
    salvarMovimentacoes();

    renderizarMovimentacoes();
    atualizarResumo();
    formulario.reset();


}

function renderizarMovimentacoes() {
    listaMovimentacoes.innerHTML = "";
    movimentacoes.forEach(function (movimentacao, index) { //forEach() Serve para passar por cada um.

        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${movimentacao.descricao}</td>
            <td>R$ ${movimentacao.valor.toFixed(2)}</td>
            <td>${movimentacao.tipo}</td>
            <td>${movimentacao.categoria}</td>
            <td>${movimentacao.data}</td>

            <td>
                <button onclick="excluirMovimentacao(${index})">
                  Excluir
                </button>
            </td>
`;

        listaMovimentacoes.appendChild(linha);
    });
}

function atualizarResumo() {

    let receitas = 0;
    let despesas = 0;

    movimentacoes.forEach(function (movimentacao) {

        if (movimentacao.tipo === "receita") {

            receitas += movimentacao.valor;

        } else {

            despesas += movimentacao.valor;

        }

    });

    const saldo = receitas - despesas;

    saldoElemento.textContent = `R$ ${saldo.toFixed(2)}`;
    receitasElemento.textContent = `R$ ${receitas.toFixed(2)}`;
    despesasElemento.textContent = `R$ ${despesas.toFixed(2)}`;

}

function salvarMovimentacoes() {

    localStorage.setItem(
        "movimentacoes",
        JSON.stringify(movimentacoes)
    );

}

function carregarMovimentacoes() {

    const dados = localStorage.getItem("movimentacoes");

    if (dados) {

        movimentacoes = JSON.parse(dados);

        renderizarMovimentacoes();
        atualizarResumo();

    }

}

function excluirMovimentacao(index) {

     movimentacoes.splice(index, 1);

    salvarMovimentacoes();
    renderizarMovimentacoes();
    atualizarResumo();
}


formulario.addEventListener("submit", adicionarmovimentacao);
carregarMovimentacoes();