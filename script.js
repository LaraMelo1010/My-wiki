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

        const menuLateral = document.querySelector('.menu_lateral');
        const btnMenu = document.querySelector('bnt-menu');
        if (menuLateral.classList.contains('open')) {
            menuLateral.classList.remove('open');
            btnMenu.innerHTML = '&#9776';
        }
}
function Tmenu() {
    const menuLateral = document.querySelector('.menu_lateral');
    const btnMenu = document.querySelector('bnt-menu');
    menuLateral.classList.toggle('open')
    if (menuLateral.classList.contains('open')) {
        btnMenu.innerHTML = '&times';
    }
    else {
        btnMenu.innerHTML = '&#9776';
    }
}