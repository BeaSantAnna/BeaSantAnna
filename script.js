const imoveis = [
  {
    titulo: "Apartamento moderno - Vila Mariana",
    tipo: "apartamento",
    descricao: "2 quartos • 78m² • 1 vaga",
    preco: "R$ 790.000",
    imagem:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
  },
  {
    titulo: "Casa ampla - Alphaville",
    tipo: "casa",
    descricao: "4 suítes • 320m² • Piscina",
    preco: "R$ 2.450.000",
    imagem:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
  },
  {
    titulo: "Sala comercial - Centro",
    tipo: "comercial",
    descricao: "95m² • 2 banheiros • Próximo ao metrô",
    preco: "R$ 610.000",
    imagem:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
  },
  {
    titulo: "Casa térrea - Jardim Europa",
    tipo: "casa",
    descricao: "3 quartos • 210m² • Área gourmet",
    preco: "R$ 1.380.000",
    imagem:
      "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=900&q=80",
  },
];

const lista = document.getElementById("lista-imoveis");
const filtro = document.getElementById("filtro-tipo");

function renderCards(tipo = "todos") {
  const filtrados =
    tipo === "todos" ? imoveis : imoveis.filter((item) => item.tipo === tipo);

  lista.innerHTML = filtrados
    .map(
      (item) => `
      <article class="card">
        <img src="${item.imagem}" alt="${item.titulo}" />
        <div class="card-content">
          <h4>${item.titulo}</h4>
          <p class="meta">${item.descricao}</p>
          <p class="price">${item.preco}</p>
        </div>
      </article>
    `
    )
    .join("");
}

filtro.addEventListener("change", (event) => {
  renderCards(event.target.value);
});

renderCards();
