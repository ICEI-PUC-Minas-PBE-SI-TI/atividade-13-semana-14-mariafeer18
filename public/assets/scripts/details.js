const API_URL = "http://localhost:3000/lugares";

async function loadDetails() {
  const container = document.getElementById("details-container"); 


  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

 
  if (!id) {
    container.innerHTML = `
      <div class="erro-mensagem">
        <h2>Parâmetro inválido</h2>
        <p>Nenhum local foi selecionado para visualização. <a href="index.html">Voltar para a Home</a></p>
      </div>`;
    return;
  }

  try {

    const response = await fetch(`${API_URL}/${id}`);
    

    if (!response.ok) {
      container.innerHTML = `
        <div class="erro-mensagem">
          <h2>Local não encontrado</h2>
          <p>O ponto turístico solicitado não existe ou foi removido. <a href="index.html">Voltar para a Home</a></p>
        </div>`;
      return;
    }

    const lugar = await response.json();


    const precoFormatado = lugar.preco === 0 ? "Acesso Gratuito" : `Entrada: R$ ${lugar.preco.toFixed(2)}`;
    
    const tagsHtml = lugar.tags.map(tag => `<span class="chip-tag">#${tag}</span>`).join(" ");

    container.innerHTML = `
      <div class="detalhes-produto">
        <a href="index.html" class="btn-voltar">← Voltar para a Home</a>
        
        <img src="${lugar.imagem}" alt="${lugar.titulo}" class="imagem-detalhe" style="width:100%; max-height:450px; object-fit:cover;">
        
        <div class="detalhes-header">
          <span class="categoria-badge">${lugar.categoria}</span>
          <h1>${lugar.titulo}</h1>
          <h3 class="preco-detalhe">${precoFormatado}</h3>
        </div>

        <div class="detalhes-corpo">
          <h3>Sobre o local</h3>
          <p>${lugar.descricaoCompleta}</p>
        </div>

        <div class="detalhes-tags">
          <h4>Tags informativas:</h4>
          <div class="tags-container">${tagsHtml}</div>
        </div>
      </div>
    `;

  } catch (error) {
    container.innerHTML = `
      <div class="erro-mensagem">
        <h2>Erro de conexão</h2>
        <p>Não foi possível conectar ao servidor. Verifique se o JSON Server está rodando.</p>
      </div>`;
    console.error("Erro ao carregar detalhes:", error);
  }
}


document.addEventListener("DOMContentLoaded", loadDetails);