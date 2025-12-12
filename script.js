const navToggle = document.querySelector('.nav__toggle');
const navMenu = document.getElementById('nav-menu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const expanded = navMenu.getAttribute('aria-expanded') === 'true';
    navMenu.setAttribute('aria-expanded', String(!expanded));
    navToggle.setAttribute('aria-expanded', String(!expanded));
  });
}

const testimonials = Array.from(document.querySelectorAll('.testimonial'));
const buttons = document.querySelectorAll('.slider__btn');
let activeIndex = testimonials.findIndex((item) => item.dataset.active === 'true');

function showTestimonial(nextIndex) {
  testimonials[activeIndex].dataset.active = 'false';
  activeIndex = (nextIndex + testimonials.length) % testimonials.length;
  testimonials[activeIndex].dataset.active = 'true';
}

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const direction = btn.dataset.direction === 'next' ? 1 : -1;
    showTestimonial(activeIndex + direction);
  });
});

setInterval(() => showTestimonial(activeIndex + 1), 6500);
