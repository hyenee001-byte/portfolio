const galleryLinks = [...document.querySelectorAll('.art-slide-link')];
const lightbox = document.querySelector('.art-lightbox');
const slideImage = lightbox.querySelector('figure img');
const slideStatus = lightbox.querySelector('.art-lightbox-status');
const closeGallery = lightbox.querySelector('.art-lightbox-close');
let activeSlide = 0;
let activeTrigger;

function renderSlide(index) {
  activeSlide = (index + galleryLinks.length) % galleryLinks.length;

  const link = galleryLinks[activeSlide];
  const thumbnail = link.querySelector('img');
  slideImage.alt = thumbnail.alt;
  slideImage.src = link.href;
  slideStatus.textContent = `${activeSlide + 1} / ${galleryLinks.length} · ${thumbnail.alt}`;
}

for (const [index, link] of galleryLinks.entries()) {
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    activeTrigger = link;
    renderSlide(index);
    lightbox.showModal();
  });
}

for (const button of lightbox.querySelectorAll('[data-step]')) {
  button.addEventListener('click', () => renderSlide(activeSlide + Number(button.dataset.step)));
}

lightbox.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    renderSlide(activeSlide + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});

closeGallery.addEventListener('click', () => lightbox.close());

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});

lightbox.addEventListener('close', () => activeTrigger.focus());
