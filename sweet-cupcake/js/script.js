// script.js
// This file contains general JavaScript functionality for the Sweet Cupcake website.

// Function to handle navigation menu clicks
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            // Prevent default link behavior
            event.preventDefault();
            const targetPage = this.getAttribute('href');

            // Navigate to the selected page
            window.location.href = targetPage;
        });
    });
});

// Function to handle smooth scrolling for anchor links
const smoothScroll = (target) => {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
};

// Example of adding smooth scroll to feedback section
const feedbackLink = document.querySelector('nav a[href="#feedback"]');
if (feedbackLink) {
    feedbackLink.addEventListener('click', (event) => {
        event.preventDefault();
        smoothScroll('#feedback');
    });
}

// Comportamento geral da interface: carrinho, avaliação por estrelas e botões
document.addEventListener("DOMContentLoaded", () => {
  const openButtons = [
    document.getElementById("cartButton"),
    document.getElementById("cartButtonBuilder"),
  ];
  const closeButtons = [
    document.getElementById("closeCart"),
    document.getElementById("closeCartBuilder"),
  ];

  openButtons.forEach((button) => {
    if (!button) return;
    button.addEventListener("click", () => {
      const panel = button.id === "cartButton" ? document.getElementById("miniCartPanel") : document.getElementById("miniCartPanelBuilder");
      panel.classList.toggle("open");
    });
  });

  closeButtons.forEach((button) => {
    if (!button) return;
    button.addEventListener("click", () => {
      button.closest(".mini-cart-panel").classList.remove("open");
    });
  });

  // Adiciona itens ao carrinho a partir da página inicial
  document.querySelectorAll(".add-cart").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.dataset.name;
      const price = Number(button.dataset.price);
      const description = button.dataset.description;
      addToCart({ name, price, description });
      button.textContent = "Adicionado!";
      button.disabled = true;
      setTimeout(() => {
        button.textContent = "Adicionar ao carrinho";
        button.disabled = false;
      }, 1200);
    });
  });

  // Sistema de avaliação com estrelas clicáveis
  document.querySelectorAll(".rating-stars").forEach((ratingGroup) => {
    const stars = Array.from(ratingGroup.children);
    stars.forEach((star, index) => {
      star.addEventListener("click", () => {
        stars.forEach((item, idx) => {
          item.classList.toggle("selected", idx <= index);
        });
      });
    });
  });
});