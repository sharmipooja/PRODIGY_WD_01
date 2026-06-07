// Select the navbar
const navbar = document.getElementById('navbar');

// When the user scrolls down 80px, add the 'scrolled' class
window.addEventListener('scroll', function () {
  if (window.scrollY > 80) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});