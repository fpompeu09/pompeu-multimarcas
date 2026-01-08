const produtos = [
  {
    nome: "Camiseta Oversized Street",
    preco: "R$ 79,90",
    imagem: "https://via.placeholder.com/400x500?text=Pompeu",
    link: "#"
  }
];

const lista = document.getElementById("listaProdutos");

produtos.forEach(p => {
  lista.innerHTML += `
    <div class="card">
      <img src="${p.imagem}">
      <h3>${p.nome}</h3>
      <p class="preco">${p.preco}</p>
      <button onclick="window.location='${p.link}'">Ver produto</button>
    </div>
  `;
});

const whatsapp = "5591981032882";
document.getElementById("whatsappBotao")
  .href = `https://wa.me/${whatsapp}`;
