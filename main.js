document.addEventListener("DOMContentLoaded", () => {
    const boton = document.getElementById("btn-hamburguesa");
    const menu = document.getElementById("nav-menu");

    if (!boton || !menu) return;

    const enlaces = menu.querySelectorAll("a");

    // Abre o cierra el menú en móvil y actualiza el estado accesible
    boton.addEventListener("click", () => {
        const estaAbierto = menu.classList.toggle("abierto");
        boton.classList.toggle("abierto", estaAbierto);
        boton.setAttribute("aria-expanded", estaAbierto);
    });

    // Cierra el menú al elegir una sección
    enlaces.forEach((enlace) => {
        enlace.addEventListener("click", () => {
            menu.classList.remove("abierto");
            boton.classList.remove("abierto");
            boton.setAttribute("aria-expanded", "false");
        });
    });
});