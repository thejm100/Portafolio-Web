document.addEventListener("DOMContentLoaded", () => {
    const boton = document.getElementById("btn-hamburguesa");
    const menu = document.getElementById("nav-menu");

    if (!boton || !menu) return;

    const enlaces = menu.querySelectorAll("a");

    boton.addEventListener("click", () => {
        const estaAbierto = menu.classList.toggle("abierto");
        boton.classList.toggle("abierto", estaAbierto);
        boton.setAttribute("aria-expanded", estaAbierto);
    });

    enlaces.forEach((enlace) => {
        enlace.addEventListener("click", () => {
            menu.classList.remove("abierto");
            boton.classList.remove("abierto");
            boton.setAttribute("aria-expanded", "false");
        });
    });
});