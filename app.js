const progress = document.querySelector('.reading-progress span');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
}

window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();

const revealItems = document.querySelectorAll('.reveal');
if (!reduceMotion && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const visual = document.querySelector('[data-parallax]');
if (visual && !reduceMotion && window.matchMedia('(pointer:fine)').matches) {
  visual.addEventListener('pointermove', (event) => {
    const rect = visual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    visual.style.transform = `translate(${x * 7}px, ${y * 7}px)`;
  });
  visual.addEventListener('pointerleave', () => {
    visual.style.transform = '';
  });
}

const modal = document.querySelector('.recipe-modal');
const modalTitle = document.querySelector('#modal-title');
const modalDescription = document.querySelector('#modal-description');
const closeButton = document.querySelector('.modal-close');
const recipeContent = {
  brownie: {
    title: 'Picolé de amendoim',
    description: 'Geladinho, cremoso e feito com pasta de amendoim, leite e banana para uma pausa doce e prática.'
  },
  mousse: {
    title: 'Brownie fit',
    description: 'Quadradinhos macios, com chocolate intenso e preparo simples para matar a vontade de doce.'
  },
  brigadeiro: {
    title: 'Mousse de limão',
    description: 'Cremosa, refrescante e fácil de preparar, com limão e uma textura leve para servir geladinha.'
  }
};

document.querySelectorAll('[data-recipe]').forEach((button) => {
  button.addEventListener('click', () => {
    const recipe = recipeContent[button.dataset.recipe];
    if (!recipe || !modal) return;
    modalTitle.textContent = recipe.title;
    modalDescription.textContent = recipe.description;
    modal.showModal();
  });
});

closeButton?.addEventListener('click', () => modal.close());
modal?.addEventListener('click', (event) => {
  if (event.target === modal) modal.close();
});
