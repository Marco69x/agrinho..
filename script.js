function mostrarDetalhes(tipo) {
    const modal = document.getElementById('modal');
    const titulo = document.getElementById('modal-titulo');
    const texto = document.getElementById('modal-texto');

    if (tipo === 'campo') {
        titulo.innerText = "Tecnologia de Ponta no Campo";
        texto.innerText = "Este trator com pneus traseiros duplos e triplos serve para diminuir a compactação do solo e aumentar a força de tração. Isso mostra que o campo hoje utiliza engenharia avançada para produzir mais alimentos em menos tempo, abastecendo os supermercados das grandes cidades.";
    } else if (tipo === 'cidade') {
        titulo.innerText = "A Festa do Trator em Santa Catarina";
        texto.innerText = "A imagem mostra o famoso desfile de tratores em Maravilha ou Irineópolis (SC), cidades que celebram a força da agricultura. Eventos como esse atraem turistas da cidade para o campo, gerando comércio, troca cultural e movimentando a economia de ambas as regiões.";
    }

    modal.classList.remove('oculto');
}

function fecharModal() {
    const modal = document.getElementById('modal');
    modal.classList.add('oculto');
}

window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target === modal) {
        fecharModal();
    }
}