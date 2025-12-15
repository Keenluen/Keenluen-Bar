document.addEventListener('DOMContentLoaded', function() {
  const nav = document.querySelector('.header');
  const scrollTrigger = 100; 
  function checkScroll() {
      if (window.scrollY >= scrollTrigger) {
          nav.classList.add('scrolled');
      } else {
          nav.classList.remove('scrolled');
      }
  }
  checkScroll();
  window.addEventListener('scroll', checkScroll);
});

document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.getElementById('main-nav-list');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      navLinks.classList.toggle('active');
      const isExpanded = navLinks.classList.contains('active');
      menuToggle.setAttribute('aria-expanded', isExpanded);
    });

    document.addEventListener('click', (event) => {
      if (navLinks.classList.contains('active')) {

        const isClickInsideMenu = navLinks.contains(event.target);
        const isClickOnToggle = menuToggle.contains(event.target);
        
        if (!isClickInsideMenu && !isClickOnToggle) {
          navLinks.classList.remove('active');
          menuToggle.setAttribute('aria-expanded', false);
        }
      }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) {
            navLinks.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', false);
        }
    });
  } else {
    console.error("Navigation elements not found! Check your IDs and classes.");
  }
});