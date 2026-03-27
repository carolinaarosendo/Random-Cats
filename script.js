async function fetchCat() {
  const container = document.getElementById('cat-container');
  try {
    // Usando a TheCatAPI (pública e gratuita)
    const response = await fetch('https://api.thecatapi.com/v1/images/search');
    const data = await response.json();
    
    // A API retorna um array: [ { url: "...", ... } ]
    const imgUrl = data[0].url;
    
    container.innerHTML = `<img src="${imgUrl}" alt="Gato" style="max-width: 400px; margin: 20px; border-radius: 8px;">`;
  } catch (error) {
    container.innerHTML = `<p style="color: red;">Erro ao carregar gatinho. Tente novamente! 😿</p>`;
  }
}

// Carrega um gato assim que a página abre
window.onload = fetchCat;