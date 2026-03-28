// Preloader
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    preloader.classList.add('fade-out');
    setTimeout(() => {
      preloader.style.display = 'none';
    }, 600); // Wait for transition
  }
});

// Init Animation on Scroll
AOS.init({
  once: true,
  offset: 100,
});

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  const icon = menuToggle.querySelector('i');
  if (navLinks.classList.contains('active')) {
    icon.classList.remove('ri-menu-line');
    icon.classList.add('ri-close-line');
  } else {
    icon.classList.remove('ri-close-line');
    icon.classList.add('ri-menu-line');
  }
});

// Close menu on link click
navLinks.querySelectorAll('a, button').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    const icon = menuToggle.querySelector('i');
    icon.classList.remove('ri-close-line');
    icon.classList.add('ri-menu-line');
  });
});

// ---- Floating Call Button ----
// On index.html: show when #rooms (Accommodations) section enters viewport.
// On other pages: show after scrolling past the hero banner.
(function () {
  const callBtn = document.querySelector('.call-float');
  if (!callBtn) return;

  const roomsSection = document.getElementById('rooms');

  if (roomsSection) {
    // index.html — use IntersectionObserver on the Accommodations section
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            callBtn.classList.add('visible');
          } else if (entry.boundingClientRect.top > 0) {
            // User scrolled back above #rooms
            callBtn.classList.remove('visible');
          }
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(roomsSection);
  } else {
    // Other pages — show after scrolling 60% past the hero banner (~50vh)
    const threshold = window.innerHeight * 0.3;
    const handleScroll = () => {
      if (window.scrollY > threshold) {
        callBtn.classList.add('visible');
      } else {
        callBtn.classList.remove('visible');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // check on load in case page is already scrolled
  }
})();