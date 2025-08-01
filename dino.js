document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("formulario-publicacion");
  const inputTitulo = document.getElementById("input-titulo");
  const inputDescripcion = document.getElementById("input-descripcion");
  const inputImagen = document.getElementById("input-imagen");
  const feed = document.getElementById("feed");

  formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    const titulo = inputTitulo.value.trim();
    const descripcion = inputDescripcion.value.trim();
    const imagenArchivo = inputImagen.files[0];

    if (!titulo || !descripcion || !imagenArchivo) {
      alert("Por favor completa todos los campos.");
      return;
    }

    const imagenURL = URL.createObjectURL(imagenArchivo);

    const card = document.createElement("div");
    card.className = "card";
    card.style.maxWidth = "25rem";
    card.style.width = "100%";

    card.innerHTML = `
      <img src="${imagenURL}" class="card-img-top" alt="Imagen del dino">
      <div class="card-body">
        <h5 class="card-title">${titulo}</h5>
        <p class="card-text">${descripcion}</p>
        <button class="btn btn-outline-danger btn-like">
          ❤️ <span class="like-count">0</span>
        </button>
      </div>
    `;

    const botonLike = card.querySelector(".btn-like");
    const contador = card.querySelector(".like-count");
    let likes = 0;
    let liked = false;

    botonLike.addEventListener("click", () => {
      liked = !liked;
      likes += liked ? 1 : -1;
      botonLike.classList.toggle("btn-outline-danger", !liked);
      botonLike.classList.toggle("btn-danger", liked);
      contador.textContent = likes;
    });

    feed.prepend(card);
    formulario.reset();
  });
});

