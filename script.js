document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById('hamburguer');
  const navLateral = document.getElementById('menu-lateral');

  btn.addEventListener('click', () => {
    navLateral.classList.toggle('show');
    btn.classList.toggle('ativo');
  });
});

  // Toggle Dark Mode
  const toggleDark = document.getElementById("toggle-dark");
  toggleDark.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    toggleDark.textContent = document.body.classList.contains("dark")
      ? "☀️ Modo Claro"
      : "🌙 Modo Escuro";
  });


