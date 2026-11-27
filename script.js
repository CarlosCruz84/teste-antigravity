/**
 * Viva Bolos da Mari - Interactive Experience Script
 * Modern Vanilla JavaScript (Lightweight, High-Performance, Accessible)
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // 1. Dynamic Year in Footer
  const yearElement = document.getElementById('currentYear');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // 2. Header Scroll Elevation
  const header = document.getElementById('header');
  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // 3. Mobile Navigation Drawer
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const navLinks = document.querySelectorAll('.nav-link');

  const toggleMobileMenu = (forceClose = false) => {
    const isCurrentlyOpen = mainNav.classList.contains('open');
    const shouldOpen = forceClose ? false : !isCurrentlyOpen;

    if (shouldOpen) {
      mainNav.classList.add('open');
      menuToggle.classList.add('open');
      menuToggle.setAttribute('aria-expanded', 'true');
      mobileOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    } else {
      mainNav.classList.remove('open');
      menuToggle.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => toggleMobileMenu());
    mobileOverlay.addEventListener('click', () => toggleMobileMenu(true));

    // Close mobile nav when clicking any link
    navLinks.forEach(link => {
      link.addEventListener('click', () => toggleMobileMenu(true));
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mainNav.classList.contains('open')) {
        toggleMobileMenu(true);
      }
    });
  }

  // 4. ScrollSpy Navigation Active States
  const sections = document.querySelectorAll('section[id]');
  const observeSection = () => {
    const scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const matchedLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);

      if (matchedLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          matchedLink.classList.add('active');
        } else {
          matchedLink.classList.remove('active');
        }
      }
    });
  };
  window.addEventListener('scroll', observeSection, { passive: true });

  // 5. Menu Filter Tabs
  const filterBtns = document.querySelectorAll('.filter-btn');
  const menuCards = document.querySelectorAll('.menu-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active filter button
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filterValue = btn.getAttribute('data-filter');

      menuCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 20);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });

  // 6. Lightbox Modal for Gallery
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  if (lightboxModal && lightboxImg) {
    const openLightbox = (src, caption) => {
      lightboxImg.src = src;
      lightboxImg.alt = caption;
      lightboxCaption.textContent = caption;
      lightboxModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
      lightboxModal.classList.remove('active');
      document.body.style.overflow = '';
      lightboxImg.src = '';
    };

    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const src = item.getAttribute('data-src');
        const caption = item.getAttribute('data-caption') || '';
        openLightbox(src, caption);
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

  // 7. Interactive Order Form -> WhatsApp Formatter
  const orderForm = document.getElementById('orderForm');
  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('clientName').value.trim();
      const city = document.getElementById('eventCity').value;
      const date = document.getElementById('eventDate').value;
      const cakeType = document.getElementById('cakeType').value;
      const guests = document.getElementById('guestCount').value;
      const notes = document.getElementById('orderNotes').value.trim();

      if (!name || !city || !date || !cakeType) {
        alert('Por favor, preencha todos os campos obrigatórios (*).');
        return;
      }

      // Format date (YYYY-MM-DD -> DD/MM/YYYY)
      let formattedDate = date;
      if (date.includes('-')) {
        const parts = date.split('-');
        if (parts.length === 3) {
          formattedDate = `${parts[2]}/${parts[1]}/${parts[0]}`;
        }
      }

      // Construct customized WhatsApp message
      let message = `🎂 *SOLICITAÇÃO DE ORÇAMENTO - VIVA BOLOS DA MARI*\n\n`;
      message += `👤 *Nome:* ${name}\n`;
      message += `📍 *Cidade:* ${city}\n`;
      message += `📅 *Data da Festa:* ${formattedDate}\n`;
      message += `🍰 *Modelo de Bolo:* ${cakeType}\n`;
      message += `👥 *Quantidade de Fatias:* ${guests}\n`;
      if (notes) {
        message += `📝 *Detalhes/Ideias:* ${notes}\n`;
      }
      message += `\n_Enviado através do site oficial viva_bolos_da_mari_`;

      const whatsappNumber = '5571991115120';
      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

      // Open WhatsApp in new tab
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }

  // 8. Back to Top Button
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 350) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }, { passive: true });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

});
