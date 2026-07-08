/**
 * College Website Core JavaScript
 * Handles cross-page functionality and interactive features.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize common UI elements
  initLoader();
  initTheme();
  initStickyHeader();
  initMobileNav();
  initBackToTop();
  initScrollAnimations();
  initToastContainer();
  
  // Initialize page-specific features conditionally
  initHeroSlider();
  initStatsCounter();
  initCountdown();
  initFAQAccordion();
  initGalleryLightbox();
  initFacultySearch();
  initFormDraftsAndValidation();
  initDepartmentHighlight();
});

/* ==========================================================================
   1. PAGE LOADER
   ========================================================================== */
function initLoader() {
  const loader = document.getElementById('loader');
  if (loader) {
    window.addEventListener('load', () => {
      loader.classList.add('fade-out');
      setTimeout(() => {
        loader.style.display = 'none';
      }, 500); // Wait for transition to complete
    });
    // Fallback if window.load has already fired or takes too long
    setTimeout(() => {
      if (!loader.classList.contains('fade-out')) {
        loader.classList.add('fade-out');
      }
    }, 3000);
  }
}

/* ==========================================================================
   2. DARK / LIGHT THEME
   ========================================================================== */
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  
  // Check persisted theme or system default
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.body.classList.add('dark-theme');
  } else {
    document.body.classList.remove('dark-theme');
  }
  
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark-theme');
      const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
      localStorage.setItem('theme', currentTheme);
      showToast('Theme Changed', `Switched to ${currentTheme} mode.`, 'info');
    });
  }
}

/* ==========================================================================
   3. STICKY NAV & SCROLL PROGRESS BAR
   ========================================================================== */
function initStickyHeader() {
  const header = document.querySelector('.header');
  const scrollProgress = document.querySelector('.scroll-progress');
  
  window.addEventListener('scroll', () => {
    // Sticky Header
    if (window.scrollY > 50) {
      header.classList.add('sticky');
    } else {
      header.classList.remove('sticky');
    }
    
    // Scroll Progress Indicator
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (windowHeight > 0 && scrollProgress) {
      const scrolled = (window.scrollY / windowHeight) * 100;
      scrollProgress.style.width = scrolled + '%';
    }
  });
}

/* ==========================================================================
   4. MOBILE NAV & HAMBURGER MENU
   ========================================================================== */
function initMobileNav() {
  const hamburger = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
    
    // Toggle dropdowns in mobile view
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const parentItem = link.parentElement;
        const dropdown = parentItem.querySelector('.nav-dropdown');
        
        // If mobile and there is a dropdown, toggle it on click
        if (window.innerWidth <= 768 && dropdown) {
          e.preventDefault();
          parentItem.classList.toggle('active');
        }
      });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      }
    });
  }
}

/* ==========================================================================
   5. BACK TO TOP BUTTON
   ========================================================================== */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    });
    
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

/* ==========================================================================
   6. SCROLL ANIMATIONS (Intersection Observer)
   ========================================================================== */
function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal');
  
  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          // Optionally unobserve after animating
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
      observer.observe(element);
    });
  } else {
    // Fallback: immediately show all elements if IntersectionObserver is not supported
    revealElements.forEach(element => {
      element.classList.add('active');
    });
  }
}

/* ==========================================================================
   7. STATISTICS COUNTER
   ========================================================================== */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  
  if (statNumbers.length === 0) return;
  
  const countUp = (element) => {
    const target = parseInt(element.getAttribute('data-target'), 10);
    const duration = 2000; // 2 seconds animation
    const startTime = performance.now();
    
    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function (easeOutQuad)
      const easeProgress = progress * (2 - progress);
      const currentVal = Math.floor(easeProgress * target);
      
      element.textContent = currentVal + (element.getAttribute('data-suffix') || '');
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        element.textContent = target + (element.getAttribute('data-suffix') || '');
      }
    };
    
    requestAnimationFrame(animate);
  };
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          countUp(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(num => observer.observe(num));
  } else {
    // Fallback if not supported
    statNumbers.forEach(num => {
      num.textContent = num.getAttribute('data-target') + (num.getAttribute('data-suffix') || '');
    });
  }
}

/* ==========================================================================
   8. HERO BANNER SLIDER
   ========================================================================== */
function initHeroSlider() {
  const slider = document.querySelector('.hero-slider');
  if (!slider) return;
  
  const container = slider.querySelector('.slider-container');
  const slides = slider.querySelectorAll('.slide');
  const prevBtn = slider.querySelector('.slider-prev');
  const nextBtn = slider.querySelector('.slider-next');
  const indicatorsContainer = slider.querySelector('.slider-indicators');
  
  let currentIndex = 0;
  const slideCount = slides.length;
  let slideInterval;
  
  // Create indicators
  slides.forEach((_, idx) => {
    const indicator = document.createElement('div');
    indicator.classList.add('indicator');
    if (idx === 0) indicator.classList.add('active');
    indicator.addEventListener('click', () => {
      goToSlide(idx);
      resetAutoPlay();
    });
    indicatorsContainer.appendChild(indicator);
  });
  
  const indicators = slider.querySelectorAll('.indicator');
  
  function updateSlider() {
    container.style.transform = `translateX(-${(currentIndex * 100) / slideCount}%)`;
    indicators.forEach((ind, idx) => {
      ind.classList.toggle('active', idx === currentIndex);
    });
  }
  
  function goToSlide(index) {
    currentIndex = (index + slideCount) % slideCount;
    updateSlider();
  }
  
  function nextSlide() {
    goToSlide(currentIndex + 1);
  }
  
  function prevSlide() {
    goToSlide(currentIndex - 1);
  }
  
  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoPlay(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoPlay(); });
  
  function startAutoPlay() {
    slideInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
  }
  
  function resetAutoPlay() {
    clearInterval(slideInterval);
    startAutoPlay();
  }
  
  startAutoPlay();
}

/* ==========================================================================
   9. EVENT COUNTDOWN TIMER
   ========================================================================== */
function initCountdown() {
  const countdownEl = document.getElementById('event-countdown');
  if (!countdownEl) return;
  
  const targetDateStr = countdownEl.getAttribute('data-date');
  const targetDate = new Date(targetDateStr).getTime();
  
  const daysEl = countdownEl.querySelector('.days');
  const hoursEl = countdownEl.querySelector('.hours');
  const minutesEl = countdownEl.querySelector('.minutes');
  const secondsEl = countdownEl.querySelector('.seconds');
  
  const updateCountdown = () => {
    const now = new Date().getTime();
    const difference = targetDate - now;
    
    if (difference <= 0) {
      countdownEl.innerHTML = '<p class="countdown-ended">Event has started!</p>';
      clearInterval(timerInterval);
      return;
    }
    
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);
    
    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
  };
  
  updateCountdown();
  const timerInterval = setInterval(updateCountdown, 1000);
}

/* ==========================================================================
   10. FAQ ACCORDION
   ========================================================================== */
function initFAQAccordion() {
  const faqQuestions = document.querySelectorAll('.faq-question');
  
  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const item = question.parentElement;
      const isActive = item.classList.contains('active');
      
      // Close other open accordion items
      document.querySelectorAll('.faq-item').forEach(otherItem => {
        otherItem.classList.remove('active');
      });
      
      // Toggle current item
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   11. GALLERY LIGHTBOX
   ========================================================================== */
function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  
  if (galleryItems.length === 0 || !lightbox) return;
  
  const lightboxImg = lightbox.querySelector('.lightbox-img');
  const lightboxCaption = lightbox.querySelector('.lightbox-caption');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');
  
  // Track images for navigation
  let activeIndex = 0;
  const images = [];
  
  // Store details and add click events
  galleryItems.forEach((item, index) => {
    const img = item.querySelector('.gallery-image');
    const title = item.querySelector('.gallery-title').textContent;
    images.push({
      src: img.getAttribute('src'),
      title: title
    });
    
    item.addEventListener('click', () => {
      activeIndex = index;
      openLightbox();
    });
  });
  
  function openLightbox() {
    updateLightbox();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Stop background scrolling
  }
  
  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
  
  function updateLightbox() {
    const item = images[activeIndex];
    lightboxImg.setAttribute('src', item.src);
    lightboxCaption.textContent = item.title;
  }
  
  function nextImage() {
    activeIndex = (activeIndex + 1) % images.length;
    updateLightbox();
  }
  
  function prevImage() {
    activeIndex = (activeIndex - 1 + images.length) % images.length;
    updateLightbox();
  }
  
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (nextBtn) nextBtn.addEventListener('click', nextImage);
  if (prevBtn) prevBtn.addEventListener('click', prevImage);
  
  // Click outside to close
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });
  
  // Keyboard Controls
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
  });
  
  // Gallery Categorization/Filtering
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filterValue = btn.getAttribute('data-filter');
      
      galleryItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   12. FACULTY FILTER & SEARCH
   ========================================================================== */
function initFacultySearch() {
  const searchInput = document.getElementById('faculty-search');
  const deptSelect = document.getElementById('faculty-dept-filter');
  const facultyCards = document.querySelectorAll('.faculty-card-wrapper');
  
  if (facultyCards.length === 0) return;
  
  const filterFaculty = () => {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const dept = deptSelect ? deptSelect.value.toLowerCase() : 'all';
    
    facultyCards.forEach(card => {
      const name = card.getAttribute('data-name').toLowerCase();
      const cardDept = card.getAttribute('data-dept').toLowerCase();
      
      const matchesSearch = name.includes(query);
      const matchesDept = (dept === 'all' || cardDept === dept);
      
      if (matchesSearch && matchesDept) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  };
  
  if (searchInput) searchInput.addEventListener('input', filterFaculty);
  if (deptSelect) deptSelect.addEventListener('change', filterFaculty);
}

/* ==========================================================================
   13. FORM VALIDATION & DRAFTS (Admissions & Contact Forms)
   ========================================================================== */
function initFormDraftsAndValidation() {
  // --- Contact Form ---
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const fields = ['contact-name', 'contact-email', 'contact-phone', 'contact-subject', 'contact-message'];
    
    // Load draft
    fields.forEach(id => {
      const element = document.getElementById(id);
      if (element) {
        const savedVal = localStorage.getItem(`draft_${id}`);
        if (savedVal) element.value = savedVal;
        
        // Save draft on change
        element.addEventListener('input', () => {
          localStorage.setItem(`draft_${id}`, element.value);
        });
      }
    });
    
    // Form submit validation
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      if (validateForm(contactForm)) {
        // Clear drafts
        fields.forEach(id => localStorage.removeItem(`draft_${id}`));
        contactForm.reset();
        
        showToast('Message Sent', 'Thank you for contacting us! We will get back to you soon.', 'success');
      }
    });
  }
  
  // --- Admissions Application Form ---
  const admissionForm = document.getElementById('admission-form');
  if (admissionForm) {
    const fields = ['adm-name', 'adm-email', 'adm-phone', 'adm-course', 'adm-dob', 'adm-marks'];
    
    // Load draft
    fields.forEach(id => {
      const element = document.getElementById(id);
      if (element) {
        const savedVal = localStorage.getItem(`draft_${id}`);
        if (savedVal) element.value = savedVal;
        
        // Save draft on change
        element.addEventListener('input', () => {
          localStorage.setItem(`draft_${id}`, element.value);
        });
      }
    });
    
    // Form submit validation
    admissionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      if (validateForm(admissionForm)) {
        // Clear drafts
        fields.forEach(id => localStorage.removeItem(`draft_${id}`));
        admissionForm.reset();
        
        showToast('Application Submitted', 'Admission Form Submitted Successfully! Our team will contact you.', 'success');
      }
    });
  }

  // --- Download Brochure Actions ---
  const downloadBtns = document.querySelectorAll('.download-brochure-btn');
  downloadBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      showToast('Download Started', 'Brochure Download Started... Check your downloads folder.', 'success');
    });
  });
}

function validateForm(form) {
  let isValid = true;
  
  const textInputs = form.querySelectorAll('input[required], textarea[required], select[required]');
  
  textInputs.forEach(input => {
    const errorEl = input.nextElementSibling && input.nextElementSibling.classList.contains('form-error') 
      ? input.nextElementSibling 
      : null;
      
    // Clear previous errors
    input.style.borderColor = '';
    if (errorEl) errorEl.style.display = 'none';
    
    // Check empty
    if (!input.value.trim()) {
      isValid = false;
      input.style.borderColor = '#ef4444';
      if (errorEl) {
        errorEl.textContent = 'This field is required.';
        errorEl.style.display = 'block';
      }
    } 
    // Check specific formats
    else if (input.type === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input.value)) {
        isValid = false;
        input.style.borderColor = '#ef4444';
        if (errorEl) {
          errorEl.textContent = 'Please enter a valid email address.';
          errorEl.style.display = 'block';
        }
      }
    } 
    else if (input.type === 'tel') {
      // 10-digit number simple regex
      const phoneRegex = /^[0-9]{10}$/;
      if (!phoneRegex.test(input.value.replace(/[-+() ]/g, ''))) {
        isValid = false;
        input.style.borderColor = '#ef4444';
        if (errorEl) {
          errorEl.textContent = 'Please enter a valid 10-digit phone number.';
          errorEl.style.display = 'block';
        }
      }
    }
  });
  
  return isValid;
}

/* ==========================================================================
   14. LAST VIEWED DEPARTMENT RECORDING
   ========================================================================== */
function initDepartmentHighlight() {
  const deptCards = document.querySelectorAll('.dept-card');
  
  if (deptCards.length > 0) {
    // Record view click
    deptCards.forEach(card => {
      const id = card.getAttribute('id');
      const learnMoreBtn = card.querySelector('.btn');
      
      if (learnMoreBtn && id) {
        learnMoreBtn.addEventListener('click', () => {
          localStorage.setItem('lastViewedDept', id);
        });
      }
    });
    
    // Highlight if last viewed exists on load
    const lastViewed = localStorage.getItem('lastViewedDept');
    if (lastViewed) {
      const savedCard = document.getElementById(lastViewed);
      if (savedCard) {
        savedCard.classList.add('highlighted-dept');
        // Scroll to card if it's not immediately visible
        setTimeout(() => {
          savedCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 600);
      }
    }
  }
}

/* ==========================================================================
   15. TOAST NOTIFICATIONS UTILITY
   ========================================================================== */
function initToastContainer() {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.classList.add('toast-container');
    document.body.appendChild(container);
  }
}

function showToast(title, message, type = 'info') {
  const container = document.querySelector('.toast-container');
  if (!container) return;
  
  const toast = document.createElement('div');
  toast.classList.add('toast', type);
  
  let icon = 'ℹ️';
  if (type === 'success') icon = '✔️';
  if (type === 'warning') icon = '⚠️';
  if (type === 'error') icon = '❌';
  
  toast.innerHTML = `
    <div class="toast-icon">${icon}</div>
    <div class="toast-body">
      <div class="toast-title">${title}</div>
      <div class="toast-msg">${message}</div>
    </div>
    <div class="toast-close">&times;</div>
  `;
  
  container.appendChild(toast);
  
  // Slide in
  setTimeout(() => {
    toast.classList.add('show');
  }, 10);
  
  // Close triggers
  const closeBtn = toast.querySelector('.toast-close');
  closeBtn.addEventListener('click', () => {
    dismissToast(toast);
  });
  
  // Auto dismiss after 4 seconds
  setTimeout(() => {
    if (toast.parentElement) {
      dismissToast(toast);
    }
  }, 4000);
}

function dismissToast(toast) {
  toast.classList.remove('show');
  toast.addEventListener('transitionend', () => {
    toast.remove();
  });
}
