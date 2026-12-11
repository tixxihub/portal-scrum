const steps = document.querySelectorAll(".step button");
function closeTips() {
    document.querySelectorAll(".tip").forEach(tip => tip.hidden = true);
}
steps.forEach((button, index) => {
    const tip = document.createElement("span");
    tip.className = "tip";
    tip.id = "detalle-" + index;
    tip.setAttribute("role", "tooltip");
    tip.textContent = button.dataset.info;
    tip.hidden = true;
    button.parentElement.append(tip);
    button.setAttribute("aria-describedby", tip.id);
    function show() {
        closeTips();
        tip.hidden = false;
    }
    button.addEventListener("focus", show);
    button.addEventListener("click", show);
    button.parentElement.addEventListener("pointerenter", show);
    button.parentElement.addEventListener("pointerleave", event => {
        if (event.pointerType === "mouse") tip.hidden = true;
    });
    button.addEventListener("blur", () => tip.hidden = true);
});
document.addEventListener("pointerdown", event => {
    if (!event.target.closest(".step")) closeTips();
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeTips();
});
