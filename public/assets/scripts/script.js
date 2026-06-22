const API_URL = "http://localhost:3000/lugares";


async function fetchItems() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Erro ao buscar dados do servidor");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Erro na requisição:", error);
    return [];
  }
}


function createCard(item) {
  const card = document.createElement("div");
  card.className = "card-turismo"; 

  const precoFormatado = item.preco === 0 ? "Gratuito" : `R$ ${item.preco.toFixed(2)}`;

  card.innerHTML = `
    <img src="${item.imagem}" alt="${item.titulo}" style="width:100%; height:200px; object-fit:cover;">
    <div class="card-body">
      <span class="categoria-badge">${item.categoria}</span>
      <h3>${item.titulo}</h3>
      <p>${item.descricaoCurta}</p>
      <div class="card-footer">
        <strong>${precoFormatado}</strong>
        <a href="details.html?id=${item.id}" class="btn-detalhes">Ver detalhes</a>
      </div>
    </div>
  `;
  return card;
}


function renderCards(items) {
  const container = document.getElementById("cards-container"); 
  container.innerHTML = "";

  if (items.length === 0) {
    container.innerHTML = "<p>Nenhum local turístico encontrado.</p>";
    return;
  }

  items.forEach(item => {
    const cardElement = createCard(item);
    container.appendChild(cardElement);
  });
}


async function init() {
  const lugares = await fetchItems();
  renderCards(lugares);
}


document.addEventListener("DOMContentLoaded", init);