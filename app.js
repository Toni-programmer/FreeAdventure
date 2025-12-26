"use strict";

const contenedor = document.getElementById("productos");
const boton = document.getElementById("btn-mostrar");

// Usamos el modal del HTML
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalClose = document.getElementById("modal-close");

modal.addEventListener("click", (e) => {
  if (e.target === modal || e.target === modalClose) {
    modal.classList.remove("active");
  }
});

boton.addEventListener("click", () => {
    fetch("productos.json")
        .then(r => r.json())
        .then(data => {

            const productos = data.productos;
            const primerosCinco = productos.slice(0, 7);

            primerosCinco.forEach(p => {
                const card = document.createElement("article");
                card.className = "card";

                card.innerHTML = `
                    <h3 class="card__title">${p.nombre}</h3>
                    <p class="card__desc">${p.descripcion}</p>
                    <p class="card__price">${p.precio.toFixed(2)}€</p>
                `;

                card.addEventListener("click", () => {
                    modalImg.src = p.imagen;
                    modal.classList.add("active");
                });

                contenedor.appendChild(card);
            });

            boton.disabled = true;
            boton.innerText = "Productos cargados";
        })
        .catch(error =>
            console.error("Error al cargar los productos:", error)
        );
});
