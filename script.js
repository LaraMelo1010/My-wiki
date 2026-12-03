function mudarItem(itemClicado) {
    const dados = dadosWiki[itemClicado];
    const painel = document.getElementById('info_principal');

    painel.innerHTML = `
        <div class = "card-header">
            <img src = "${dados.imagem}" alt = "imagem de ${dados.nome}" class = "imagem"/>
            <h1>${dados.nome}</h1>
        </div>
        <div class = "card-body">
            <p>${dados.resumo}</p>
        </div>`;
}