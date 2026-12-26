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

const visuals = document.querySelectorAll('[data-parallax]');
if (!reduceMotion && window.matchMedia('(pointer:fine)').matches) {
  visuals.forEach((visual) => {
    visual.addEventListener('pointermove', (event) => {
      const rect = visual.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      visual.style.transform = `translate(${x * 7}px, ${y * 7}px)`;
    });
    visual.addEventListener('pointerleave', () => {
      visual.style.transform = '';
    });
  });
}

/* Inércia de rolagem adaptada do código enviado: lerp, limite e loop visível. */
const lerp = (a, b, t) => a + (b - a) * t;
const limitar = (value, min, max) => Math.max(min, Math.min(max, value));

function progressoNaTela(element) {
  const rect = element.getBoundingClientRect();
  const height = window.innerHeight || 800;
  return limitar((height - rect.top) / (height + rect.height), 0, 1);
}

function laco(element, passo) {
  let frame = null;
  let ativo = false;
  const rodar = () => {
    passo();
    if (ativo) frame = requestAnimationFrame(rodar);
  };
  const ligar = () => {
    if (!ativo) {
      ativo = true;
      rodar();
    }
  };
  const desligar = () => {
    ativo = false;
    if (frame) cancelAnimationFrame(frame);
  };
  const observer = new IntersectionObserver(([entry]) => {
    entry.isIntersecting ? ligar() : desligar();
  }, { threshold: 0 });
  observer.observe(element);
  return () => {
    desligar();
    observer.disconnect();
  };
}

window.FX = window.FX || {};
window.FX.j10 = function (root) {
  if (reduceMotion) return;
  root.querySelectorAll('.recipe-visual-stage').forEach((stage) => {
    let alvo = 0;
    let atual = 0;
    const atualizarAlvo = () => {
      const rect = stage.getBoundingClientRect();
      const deslocamento = (window.innerHeight * 0.52 - (rect.top + rect.height * 0.5)) * 0.045;
      alvo = limitar(deslocamento, -18, 18);
    };
    window.addEventListener('scroll', atualizarAlvo, { passive: true });
    window.addEventListener('resize', atualizarAlvo);
    atualizarAlvo();
    laco(stage, () => {
      atual = lerp(atual, alvo, 0.08);
      stage.style.setProperty('--inertia-y', `${atual.toFixed(2)}px`);
    });
  });
};
window.FX.j10(document);

const modal = document.querySelector('.recipe-modal');
const modalTitle = document.querySelector('#modal-title');
const modalDescription = document.querySelector('#modal-description');
const closeButton = document.querySelector('.modal-close');
const recipeContent = {
  brownie: {
    title: 'Brigadeirão fit',
    description: 'Cremoso, chocolatudo e prático, com uma finalização especial para matar a vontade de doce.'
  },
  mousse: {
    title: 'Sorvete de abacaxi',
    description: 'Gelado, cremoso e refrescante, feito com fruta e poucos ingredientes para uma pausa deliciosa.'
  },
  brigadeiro: {
    title: 'Mini banoffee',
    description: 'Camadas de banana, creme e farofa crocante em porções práticas para servir e aproveitar.'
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
