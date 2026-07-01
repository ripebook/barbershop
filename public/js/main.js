document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconPath = document.getElementById('menu-icon-path');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const navLinks = document.querySelectorAll('#navbar a[href^="#"]');
  const sections = document.querySelectorAll('header, section');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('bg-surface', 'shadow-lg');
      navbar.classList.remove('bg-surface/80');
      navbar.querySelector('div').classList.remove('h-20');
      navbar.querySelector('div').classList.add('h-16');
    } else {
      navbar.classList.remove('bg-surface', 'shadow-lg');
      navbar.classList.add('bg-surface/80');
      navbar.querySelector('div').classList.add('h-20');
      navbar.querySelector('div').classList.remove('h-16');
    }
  });

  menuToggle.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.contains('hidden');
    if (isHidden) {
      mobileMenu.classList.remove('hidden');
      menuIconPath.setAttribute('d', 'M6 18L18 6M6 6l12 12');
    } else {
      mobileMenu.classList.add('hidden');
      menuIconPath.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
    }
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      menuIconPath.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
    });
  });

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = targetElement.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  const observerOptions = {
    root: null,
    rootMargin: '-50% 0px -50% 0px',
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const activeId = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${activeId}`) {
            link.classList.add('text-accent');
            link.classList.remove('text-text-primary');
          } else {
            link.classList.remove('text-accent');
            link.classList.add('text-text-primary');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => sectionObserver.observe(section));

  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.testimonial-dot');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  let currentSlide = 0;
  let autoplayInterval;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      if (i === index) {
        slide.classList.remove('opacity-0', 'pointer-events-none');
        slide.classList.add('opacity-100');
      } else {
        slide.classList.remove('opacity-100');
        slide.classList.add('opacity-0', 'pointer-events-none');
      }
    });

    dots.forEach((dot, i) => {
      if (i === index) {
        dot.classList.remove('bg-border-sutil');
        dot.classList.add('bg-accent');
      } else {
        dot.classList.remove('bg-accent');
        dot.classList.add('bg-border-sutil');
      }
    });

    currentSlide = index;
  }

  function nextSlide() {
    let next = currentSlide + 1;
    if (next >= slides.length) {
      next = 0;
    }
    showSlide(next);
  }

  function prevSlide() {
    let prev = currentSlide - 1;
    if (prev < 0) {
      prev = slides.length - 1;
    }
    showSlide(prev);
  }

  function startAutoplay() {
    autoplayInterval = setInterval(nextSlide, 5000);
  }

  function stopAutoplay() {
    clearInterval(autoplayInterval);
  }

  prevBtn.addEventListener('click', () => {
    prevSlide();
    stopAutoplay();
    startAutoplay();
  });

  nextBtn.addEventListener('click', () => {
    nextSlide();
    stopAutoplay();
    startAutoplay();
  });

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
      stopAutoplay();
      startAutoplay();
    });
  });

  const testimonialContainer = document.getElementById('testimonial-slider');
  testimonialContainer.addEventListener('mouseenter', stopAutoplay);
  testimonialContainer.addEventListener('mouseleave', startAutoplay);

  slides.forEach((slide, i) => {
    if (i !== 0) {
      slide.classList.add('opacity-0', 'pointer-events-none');
    }
  });

  startAutoplay();

  const revealElements = document.querySelectorAll('#galeria img, #precios > div > div, #contacto > div > div');
  
  const revealObserverOptions = {
    root: null,
    threshold: 0.15,
    rootMargin: '0px'
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('opacity-0', 'translate-y-4');
        entry.target.classList.add('opacity-100', 'translate-y-0', 'transition-all', 'duration-700');
        revealObserver.unobserve(entry.target);
      }
    });
  }, revealObserverOptions);

  revealElements.forEach(el => {
    el.classList.add('opacity-0', 'translate-y-4');
    revealObserver.observe(el);
  });
});
