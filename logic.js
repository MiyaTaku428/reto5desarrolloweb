const API_KEY = "46e33c11bc2fec73da08966c17b9e01d";
const API_URL = `https://gnews.io/api/v4/top-headlines?lang=es&country=us&apikey=${API_KEY}`;


const container = document.getElementById("news-container");
const refreshBtn = document.getElementById("refresh-btn");

// Función principal
function cargarNoticias() {
    container.innerHTML = `<p class="loading">Cargando noticias...</p>`;

    fetch(API_URL)
        .then(response => response.json())
        .then(data => {
            container.innerHTML = "";

            if (!data.articles || data.articles.length === 0) {
                container.innerHTML = "<p>No hay noticias disponibles.</p>";
                return;
            }

            data.articles.forEach(article => {
                const card = `
                    <div class="news-card">
                        <h3>
                            <a href="${article.url}" target="_blank">
                                ${article.title}
                            </a>
                        </h3>
                        <p>${article.description || "Sin descripción"}</p>
                    </div>
                `;
                container.innerHTML += card;
            });
        })
        .catch(() => {
            container.innerHTML = `<p>Error al cargar noticias. Intenta de nuevo.</p>`;
        });
}

// Refrescar noticias sin recargar la página
refreshBtn.addEventListener("click", cargarNoticias);

// Cargar al inicio
cargarNoticias();
