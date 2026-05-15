const menuButtons = document.querySelectorAll(".menu-toggle");
const yearNodes = document.querySelectorAll("#year");

menuButtons.forEach((button) => {
  const targetId = button.getAttribute("aria-controls");
  const menu = targetId ? document.getElementById(targetId) : null;

  if (!menu) {
    return;
  }

  button.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(isOpen));
  });
});

yearNodes.forEach((node) => {
  node.textContent = String(new Date().getFullYear());
});
