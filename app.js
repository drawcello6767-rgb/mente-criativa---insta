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

const filterButtons = document.querySelectorAll('[data-filter]');
const recipeCards = document.querySelectorAll('.recipe-card[data-category]');
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    recipeCards.forEach((card) => {
      const shouldShow = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !shouldShow);
      if (shouldShow) card.classList.add('is-visible');
    });
  });
});

const modal = document.querySelector('.recipe-modal');
const modalTitle = document.querySelector('#modal-title');
const modalDescription = document.querySelector('#modal-description');
const closeButton = document.querySelector('.modal-close');
const recipeContent = {
  brownie: {
    title: 'Brownie de batata-doce',
    description: 'Textura macia, cacau e um preparo simples para quando bater a vontade de um doce com cara de sobremesa de verdade.'
  },
  mousse: {
    title: 'Mousse de chocolate com abacate',
    description: 'Cremosa, geladinha e pronta em poucos minutos — uma ideia para transformar ingredientes simples em uma pausa especial.'
  },
  brigadeiro: {
    title: 'Brigadeiro fit de banana e pasta de amendoim',
    description: 'Docinhos de frigideira com sabor de infância e um toque prático para preparar sem forno.'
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
