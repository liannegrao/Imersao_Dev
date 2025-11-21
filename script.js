// Efeito parallax leve no background com o mouse
let cardContainer = document.querySelector(".cards");
let dados = [];

async function iniciarBusca() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);
}

function renderizarCards(dadosFiltrados) {
    cardContainer.innerHTML = '';
    for (let dado of dadosFiltrados) {

        let card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <i class="${dado.icone} icon"></i>
            <h3>${dado.nome}</h3>
            <p>${dado.descricao}</p>
            <p class="tecnologias"><strong>Tecnologias:</strong> ${dado.tecnologias}</p>
        `;

        cardContainer.appendChild(card);
    }
}

function search() {
    const searchTerm = document.querySelector('input[type="text"]').value.toLowerCase();
    const filtered = dados.filter(dado =>
        dado.nome.toLowerCase().includes(searchTerm) ||
        dado.tecnologias.toLowerCase().includes(searchTerm)
    );
    renderizarCards(filtered);
}

// Adiciona o evento de busca para o clique no botão.
document.getElementById("botao-busca").addEventListener("click", search);

document.addEventListener("mousemove", (e) => {
  const bg = document.querySelector(".background");
  let x = (e.clientX / window.innerWidth) * 20;
  let y = (e.clientY / window.innerHeight) * 20;

  bg.style.transform = `translate(${x}px, ${y}px)`;
});
