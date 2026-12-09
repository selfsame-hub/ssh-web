const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('menuToggle');
const navItems = document.querySelectorAll('.nav-item');

if (menuToggle && sidebar) {
  const updateMenuToggle = () => {
    const isCollapsed = sidebar.classList.contains('collapsed');
    const label = isCollapsed ? 'Expandir menu lateral' : 'Recolher menu lateral';

    menuToggle.setAttribute('aria-expanded', String(!isCollapsed));
    menuToggle.setAttribute('aria-label', label);
    menuToggle.title = label;
  };

  updateMenuToggle();
  menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    updateMenuToggle();
  });
}

const paginaAtual = window.location.pathname.split('/').pop();

navItems.forEach((item) => {
  const href = item.getAttribute('href').replace('./', '');
  
  if (href === paginaAtual) {
    item.classList.add('active');
  } else {
    item.classList.remove('active');
  }
});