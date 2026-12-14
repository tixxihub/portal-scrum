const botones = document.querySelectorAll(".flow button");
const ayuda = document.createElement("div");
ayuda.id = "ayuda";
ayuda.setAttribute("role", "tooltip");
ayuda.hidden = true;
document.body.append(ayuda);

function ocultar() {
    ayuda.hidden = true;
    document.querySelector('[aria-describedby="ayuda"]')?.removeAttribute("aria-describedby");
}

function mostrar(boton) {
    ocultar();
    ayuda.textContent = boton.dataset.info;
    boton.setAttribute("aria-describedby", ayuda.id);
    ayuda.hidden = false;

    const rect = boton.getBoundingClientRect();
    const centro = rect.left + (rect.width - ayuda.offsetWidth) / 2;
    const limite = document.documentElement.clientWidth - ayuda.offsetWidth - 8;
    ayuda.style.left = Math.max(8, Math.min(centro, limite)) + "px";
    const arriba = rect.top - ayuda.offsetHeight - 8;
    ayuda.style.top = (arriba >= 8 ? arriba : rect.bottom + 8) + "px";
}

for (const boton of botones) {
    boton.addEventListener("pointerenter", evento => {
        if (evento.pointerType === "mouse") mostrar(boton);
    });
    boton.addEventListener("pointerleave", evento => {
        if (evento.pointerType === "mouse") ocultar();
    });
    boton.addEventListener("focus", () => mostrar(boton));
    boton.addEventListener("click", () => mostrar(boton));
    boton.addEventListener("blur", ocultar);
}

document.addEventListener("pointerdown", evento => {
    if (!evento.target.closest(".flow button")) ocultar();
});
document.addEventListener("keydown", evento => {
    if (evento.key === "Escape") ocultar();
});
window.addEventListener("resize", ocultar);
window.addEventListener("scroll", ocultar, { passive: true });
