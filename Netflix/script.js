// Funcionalidade de Dark Mode e Light Mode

// Elemento de alternância
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Verifica se existe preferência salva no localStorage
const savedTheme = localStorage.getItem('theme') || 'light';

// Define o tema inicial
function setTheme(theme) {
  htmlElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  updateButtonText(theme);
}

// Atualiza o ícone do botão
function updateButtonText(theme) {
  if (themeToggleBtn) {
    if (theme === 'dark') {
      themeToggleBtn.textContent = '☀️';
    } else {
      themeToggleBtn.textContent = '🌙';
    }
  }
}

// Define o tema ao carregar a página
setTheme(savedTheme);

// Alterna entre dark e light mode ao clicar no botão
if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  });
}

// Funcionalidade do botão "Adicionar Perfil"
const addProfileBtn = document.querySelector('.add-profile-btn');
if (addProfileBtn) {
  addProfileBtn.addEventListener('click', () => {
    alert('Funcionalidade de adicionar novo perfil em desenvolvimento!');
  });
}

// Salva perfil ativo no localStorage ao selecionar
const profileLinks = document.querySelectorAll('.profile-link');
profileLinks.forEach(link => {
  link.addEventListener('click', () => {
    const nome = link.dataset.perfilNome;
    const imagem = link.dataset.perfilImagem;

    if (nome && imagem) {
      localStorage.setItem('perfilAtivoNome', nome);
      localStorage.setItem('perfilAtivoImagem', imagem);
    }
  });
});
