console.log("blog.js cargado");

document.addEventListener('DOMContentLoaded', () => {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  const menuBtn = document.getElementById('menu-btn'); // usa el ID de tu botón
  const mobileMenu = document.getElementById('mobile-menu'); // usa el ID de tu menú

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }
});

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('max-h-0');
    menu.classList.toggle('max-h-[500px]');
}