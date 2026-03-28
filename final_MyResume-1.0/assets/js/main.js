/**
* Main JavaScript for Mohammed Hedda Portfolio
* Navigation, animations, filters - NO FORM HANDLING
*/

(function() {
  "use strict";

  // Add animations to document
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeOut {
      from { opacity: 1; transform: translateY(0); }
      to { opacity: 0; transform: translateY(-10px); }
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    .loading-spinner {
      width: 20px;
      height: 20px;
      border: 2px solid #eaeaea;
      border-top-color: #000;
      border-radius: 50%;
      animation: spin 0.6s linear infinite;
      display: inline-block;
    }
  `;
  document.head.appendChild(style);

  /**
   * Mobile Navigation Toggle
   */
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navMenu = document.querySelector('.nav-menu');

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
      navMenu.classList.toggle('active');
      const icon = this.querySelector('i');
      if (icon) {
        icon.classList.toggle('bi-list');
        icon.classList.toggle('bi-x');
      }
    });
  }

  /**
   * Fermer le menu mobile en cliquant sur un lien
   */
  document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        const icon = mobileMenuBtn?.querySelector('i');
        if (icon) {
          icon.classList.remove('bi-x');
          icon.classList.add('bi-list');
        }
      }
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => {
          preloader.remove();
        }, 300);
      }, 500);
    });
  }

  /**
   * Bouton retour en haut
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      if (window.scrollY > 300) {
        scrollTop.classList.add('active');
      } else {
        scrollTop.classList.remove('active');
      }
    }
  }

  if (scrollTop) {
    scrollTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation au scroll (AOS)
   */
  function aosInit() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 600,
        easing: 'ease-in-out',
        once: true,
        mirror: false,
        offset: 50
      });
    }
  }
  window.addEventListener('load', aosInit);

  /**
   * Initialisation des compteurs de statistiques
   */
  const statsNumbers = document.querySelectorAll('.stats-number');
  statsNumbers.forEach(stat => {
    const target = parseInt(stat.getAttribute('data-purecounter-end'));
    if (target && !stat.hasAttribute('data-counted')) {
      stat.setAttribute('data-counted', 'true');
      let current = 0;
      const duration = 2000;
      const increment = target / (duration / 16);
      const updateNumber = () => {
        current += increment;
        if (current < target) {
          stat.textContent = Math.floor(current);
          requestAnimationFrame(updateNumber);
        } else {
          stat.textContent = target;
        }
      };
      updateNumber();
    } else if (target) {
      stat.textContent = target;
    }
  });

  /**
   * Initialisation de GLightbox pour les images
   */
  if (typeof GLightbox !== 'undefined') {
    const glightbox = GLightbox({
      selector: '.glightbox',
      touchNavigation: true,
      loop: false,
      autoplayVideos: true
    });
  }

  /**
   * Filtres du portfolio avec Isotope
   */
  const isotopeLayouts = document.querySelectorAll('.isotope-layout');
  if (isotopeLayouts.length > 0 && typeof Isotope !== 'undefined' && typeof imagesLoaded !== 'undefined') {
    isotopeLayouts.forEach(function(isotopeItem) {
      let layout = isotopeItem.getAttribute('data-layout') || 'masonry';
      let filter = isotopeItem.getAttribute('data-default-filter') || '*';
      let sort = isotopeItem.getAttribute('data-sort') || 'original-order';

      let initIsotope;
      const container = isotopeItem.querySelector('.isotope-container');
      if (container) {
        imagesLoaded(container, function() {
          initIsotope = new Isotope(container, {
            itemSelector: '.isotope-item',
            layoutMode: layout,
            filter: filter,
            sortBy: sort,
            percentPosition: true,
            masonry: {
              columnWidth: '.isotope-item'
            }
          });
        });

        const filters = isotopeItem.querySelectorAll('.isotope-filters li');
        filters.forEach(function(filterBtn) {
          filterBtn.addEventListener('click', function() {
            isotopeItem.querySelector('.isotope-filters .filter-active')?.classList.remove('filter-active');
            this.classList.add('filter-active');
            if (initIsotope) {
              initIsotope.arrange({
                filter: this.getAttribute('data-filter')
              });
            }
            setTimeout(aosInit, 100);
          });
        });
      }
    });
  }

  /**
   * Effet d'ombre sur la navbar au scroll
   */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
      } else {
        navbar.style.boxShadow = 'none';
      }
    });
  }

  /**
   * Lien actif dans la navigation selon le scroll
   */
  const navLinks = document.querySelectorAll('.nav-menu a');
  
  function updateActiveNavLink() {
    const scrollPosition = window.scrollY + 150;
    
    navLinks.forEach(link => {
      const hash = link.getAttribute('href');
      if (hash && hash !== '#') {
        const section = document.querySelector(hash);
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionBottom = sectionTop + section.offsetHeight;
          
          if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        }
      }
    });
  }
  
  window.addEventListener('load', updateActiveNavLink);
  window.addEventListener('scroll', updateActiveNavLink);

  /**
   * Défilement fluide pour les liens ancres
   */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offsetTop = target.offsetTop - 70;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
        
        history.pushState(null, null, href);
      }
    });
  });

  /**
   * Gestion du hash dans l'URL au chargement
   */
  if (window.location.hash) {
    setTimeout(() => {
      const target = document.querySelector(window.location.hash);
      if (target) {
        const offsetTop = target.offsetTop - 70;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    }, 100);
  }

  /**
   * Téléchargement du CV
   */
  const downloadBtn = document.getElementById('download-resume');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', function(e) {
      e.preventDefault();
      const pdfUrl = 'assets/resume/mohammed_hedda_resume.pdf';
      const link = document.createElement('a');
      link.href = pdfUrl;
      link.download = 'Mohammed_Hedda_CV.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      link.addEventListener('error', function() {
        alert('Le fichier CV est introuvable. Veuillez réessayer plus tard.');
      });
    });
  }

  /**
   * Animation de chargement des images
   */
  const allImages = document.querySelectorAll('img');
  allImages.forEach(img => {
    img.addEventListener('load', function() {
      this.style.opacity = '1';
    });
    if (img.complete) {
      img.style.opacity = '1';
    } else {
      img.style.opacity = '0';
      img.style.transition = 'opacity 0.3s';
    }
  });

  console.log('Portfolio initialisé avec succès');

  /**
 * CONTACT FORM HANDLER - Netlify Forms with AJAX (No Redirect)
 */
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  const statusDiv = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');
  let isSubmitting = false;
  
  // Function to show messages
  function showMessage(message, type) {
    if (statusDiv) {
      statusDiv.style.display = 'block';
      statusDiv.innerHTML = message;
      statusDiv.className = '';
      
      if (type === 'success') {
        statusDiv.style.background = 'linear-gradient(135deg, #00b09b, #96c93d)';
        statusDiv.style.color = 'white';
        statusDiv.style.padding = '16px 24px';
        statusDiv.style.borderRadius = '12px';
        statusDiv.style.marginBottom = '20px';
        statusDiv.style.fontSize = '14px';
        statusDiv.style.fontWeight = '500';
        statusDiv.style.textAlign = 'left';
        statusDiv.style.border = 'none';
      } else if (type === 'error') {
        statusDiv.style.background = 'linear-gradient(135deg, #ff6b6b, #ee5a24)';
        statusDiv.style.color = 'white';
        statusDiv.style.padding = '16px 24px';
        statusDiv.style.borderRadius = '12px';
        statusDiv.style.marginBottom = '20px';
        statusDiv.style.fontSize = '14px';
        statusDiv.style.fontWeight = '500';
        statusDiv.style.textAlign = 'left';
        statusDiv.style.border = 'none';
      } else if (type === 'loading') {
        statusDiv.style.background = '#f8f9fa';
        statusDiv.style.color = '#000';
        statusDiv.style.padding = '14px 24px';
        statusDiv.style.borderRadius = '50px';
        statusDiv.style.marginBottom = '20px';
        statusDiv.style.fontSize = '14px';
        statusDiv.style.fontWeight = '500';
        statusDiv.style.textAlign = 'center';
        statusDiv.style.border = '1px solid #eaeaea';
        statusDiv.innerHTML = '<span style="display: inline-block; width: 18px; height: 18px; border: 2px solid #eaeaea; border-top-color: #000; border-radius: 50%; animation: spin 0.6s linear infinite; margin-right: 10px; vertical-align: middle;"></span> Envoi en cours...';
      }
      
      // Auto hide after 5 seconds for success/error
      if (type !== 'loading') {
        setTimeout(() => {
          statusDiv.style.display = 'none';
        }, 5000);
      }
    }
  }
  
  contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Prevent double submission
    if (isSubmitting) return;
    isSubmitting = true;
    
    // Show loading
    showMessage('', 'loading');
    
    // Disable submit button
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.6';
    }
    
    // Get form data
    const formData = new FormData(contactForm);
    
    try {
      // Submit to Netlify Forms
      const response = await fetch('/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams(formData).toString()
      });
      
      if (response.ok) {
        // Show success message
        showMessage('✅ Votre message a été envoyé avec succès ! Je vous répondrai dans les plus brefs délais.', 'success');
        
        // Reset form
        contactForm.reset();
        
        // Scroll to the success message
        statusDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        throw new Error('Submission failed');
      }
    } catch (error) {
      console.error('Error:', error);
      showMessage('❌ Une erreur est survenue. Veuillez réessayer plus tard.', 'error');
    } finally {
      // Re-enable submit button
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
      }
      isSubmitting = false;
    }
  });
}

})();