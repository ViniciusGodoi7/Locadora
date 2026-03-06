let filmes = JSON.parse(localStorage.getItem("filmes")) || [];

let editandoId = null;

document.addEventListener("DOMContentLoaded", renderizarTabela);

function abrirModal() {
    document.getElementById("modal").style.display = "block";
}

function fecharModal() {
    document.getElementById("modal").style.display = "none";
    limparCampos();
    editandoId = null;
}

function salvarFilme(){

    const imagem = document.getElementById("imagem").value;
    const nome = document.getElementById("nome").value.trim();
    const genero = document.getElementById("genero").value.trim();
    const ano = document.getElementById("ano").value;
    const classificacao = document.getElementById("classificacao").value.trim();
    const produtora = document.getElementById("produtora").value.trim();

    if(!genero || !nome){
        alert("Genero e Nome são obrigatórios!");
        return;
    }

    if(editandoId){

        const index = filmes.findIndex(f => f.id === editandoId);

        filmes[index] = {
            id: editandoId,
            imagem,
            nome,
            genero,
            ano,
            classificacao,
            produtora
        };

    } else {

        const novoFilme = {
            id: Date.now(),
            imagem,
            nome,
            genero,
            ano,
            classificacao,
            produtora
        };

        filmes.push(novoFilme);
    }

    atualizarLocalStorage();
    renderizarTabela();
    fecharModal();
}

function renderizarTabela(){

    const tabela = document.getElementById("dados");

    tabela.innerHTML = "";

    filmes.forEach(filme => {

        tabela.innerHTML += `
        <tr>

        <td><img src="${filme.imagem}" width="60"></td>
        <td>${filme.nome}</td>
        <td>${filme.genero}</td>
        <td>${filme.ano}</td>
        <td>${filme.classificacao}</td>
        <td>${filme.produtora}</td>

        <td>
        <button onclick="editarFilme(${filme.id})">Editar</button>
        <button onclick="excluirFilme(${filme.id})">Excluir</button>
        </td>

        </tr>
        `;
    });

}

function editarFilme(id){

    const filme = filmes.find(f => f.id === id);

    document.getElementById("imagem").value = filme.imagem;
    document.getElementById("nome").value = filme.nome;
    document.getElementById("genero").value = filme.genero;
    document.getElementById("ano").value = filme.ano;
    document.getElementById("classificacao").value = filme.classificacao;
    document.getElementById("produtora").value = filme.produtora;

    editandoId = id;

    abrirModal();
}

function excluirFilme(id){

    if(!confirm("Deseja realmente excluir?")) return;

    filmes = filmes.filter(filme => filme.id !== id);

    atualizarLocalStorage();
    renderizarTabela();
}

function atualizarLocalStorage(){

    localStorage.setItem("filmes", JSON.stringify(filmes));

}

function limparCampos(){

    document.getElementById("genero").value = "";
    document.getElementById("nome").value = "";
    document.getElementById("ano").value = "";
    document.getElementById("classificacao").value = "";
    document.getElementById("produtora").value = "";
    document.getElementById("imagem").value = "";

}

function filtrar(){

    const generoFiltro = document.getElementById("filtro").value;

    const tabela = document.getElementById("dados");

    tabela.innerHTML = "";

    filmes.forEach(filme => {

        if(generoFiltro === "todos" || filme.genero === generoFiltro){

            tabela.innerHTML += `
            <tr>

            <td><img src="${filme.imagem}" width="60"></td>
            <td>${filme.nome}</td>
            <td>${filme.genero}</td>
            <td>${filme.ano}</td>
            <td>${filme.classificacao}</td>
            <td>${filme.produtora}</td>

            <td>
            <button onclick="editarFilme(${filme.id})">Editar</button>
            <button onclick="excluirFilme(${filme.id})">Excluir</button>
            </td>

            </tr>
            `;
        }

    });

}