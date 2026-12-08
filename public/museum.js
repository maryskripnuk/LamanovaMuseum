
const menu = document.querySelector('#menuToggle');
const mobileNav = document.querySelector('#mobileNav');
function setMenu(open) {
  mobileNav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobileNav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
