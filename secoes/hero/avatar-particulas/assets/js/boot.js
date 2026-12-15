// Apresentação do produto: foco gerenciado pelo dialog nativo e fechamento com Esc.
const productDialog = document.querySelector('#como-funciona');
const productButton = document.querySelector('.pill');
productButton.addEventListener('click', () => productDialog.showModal());
productDialog.addEventListener('click', event => {
  const rect = productDialog.getBoundingClientRect();
  if (event.target === productDialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) productDialog.close();
});

// Mantém o conteúdo e o retrato disponíveis se o WebGL falhar.
function showFallback() {
  const page = document.querySelector('.page');
  page.classList.add('has-fallback');
  page.dataset.phase = 'ready';
  document.querySelector('.loader').hidden = true;
}

window.addEventListener('heroerror', showFallback);
import('./hero.min.js').catch(error => {
  console.error('Retrato interativo indisponível:', error);
  showFallback();
});
