const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('#nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', String(open));
}

btn.addEventListener('click', () => {
  setMenu(!nav.classList.contains('open'));
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});
const form = document.querySelector('#contact-form');
const status = document.querySelector('#form-status');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    status.textContent = 'Please fill every field correctly. Mobile number must be 10 digits.';
    form.reportValidity();
    return;
  }

  status.textContent = 'Sending...';

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });

    if (response.ok) {
      form.reset();
      status.textContent = 'Thank you! Your message has been sent.';
    } else {
      status.textContent = 'Sorry, sending failed. Please call or WhatsApp us instead.';
    }
  } catch (error) {
    status.textContent = 'Network problem. Please check your internet and try again.';
  }
});
fetch('content.json', { cache: 'no-cache' })
  .then((res) => res.json())
  .then((data) => {
    if (data.hours) document.querySelector('#hours').textContent = data.hours;
    if (data.area) document.querySelector('#area').textContent = data.area;
    if (data.announcement) {
      const box = document.querySelector('#announcement');
      box.textContent = data.announcement;
      box.hidden = false;
    }
  })
  .catch(() => {});
const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );
  revealItems.forEach((el) => observer.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add('is-visible'));
}
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    let tick;
    let lenis;

    if (window.Lenis) {
      lenis = new Lenis({ anchors: true });
      lenis.on('scroll', ScrollTrigger.update);
      tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    gsap.to('.progress', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
      },
    });

    gsap.to('.hero-img', {
      yPercent: -8,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    return () => {
      if (tick) gsap.ticker.remove(tick);
      if (lenis) lenis.destroy();
    };
  });
}
