import { defaultConfig } from './config/default-config.js';
import { createHeader } from './components/Header.js';
import { createHero } from './components/Hero.js';
import { createAbout } from './components/About.js';
import { createServices } from './components/Services.js';
import { createProperties } from './components/Properties.js';
import { createTestimonials } from './components/Testimonials.js';
import { createContact } from './components/Contact.js';
import { createFooter } from './components/Footer.js';

export class RealEstateFramework {
  constructor(customConfig = {}) {
    this.config = this.mergeConfig(defaultConfig, customConfig);
    this.applyTheme();
  }

  mergeConfig(defaultConf, customConf) {
    const merged = JSON.parse(JSON.stringify(defaultConf));
    
    Object.keys(customConf).forEach(key => {
      if (typeof customConf[key] === 'object' && !Array.isArray(customConf[key])) {
        merged[key] = { ...merged[key], ...customConf[key] };
      } else {
        merged[key] = customConf[key];
      }
    });
    
    return merged;
  }

  applyTheme() {
    const root = document.documentElement;
    root.style.setProperty('--primary-color', this.config.branding.primaryColor);
    root.style.setProperty('--secondary-color', this.config.branding.secondaryColor);
    root.style.setProperty('--accent-color', this.config.branding.accentColor);
    
    if (this.config.branding.fontFamily) {
      document.body.style.fontFamily = this.config.branding.fontFamily;
    }
  }

  generateHTML() {
    const components = [];
    
    components.push(createHeader(this.config));
    
    if (this.config.features.showHero) {
      components.push(createHero(this.config));
    }
    
    if (this.config.features.showAbout) {
      components.push(createAbout(this.config));
    }
    
    if (this.config.features.showServices) {
      components.push(createServices(this.config));
    }
    
    if (this.config.features.showProperties) {
      components.push(createProperties(this.config));
    }
    
    if (this.config.features.showTestimonials) {
      components.push(createTestimonials(this.config));
    }
    
    if (this.config.features.showContact) {
      components.push(createContact(this.config));
    }
    
    components.push(createFooter(this.config));
    
    return components.join('');
  }

  render(containerId = 'app') {
    const container = document.getElementById(containerId);
    if (!container) {
      console.error(`Container with id "${containerId}" not found`);
      return;
    }
    
    container.innerHTML = this.generateHTML();
    this.addEventListeners();
  }

  addEventListeners() {
    this.addSmoothScrolling();
    this.addMobileMenu();
    this.addContactForm();
    this.addCarouselFunctionality();
    this.addPageLoadAnimations();
    this.addFloatingMessagePopup();
  }

  addSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }

  addMobileMenu() {
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');
    
    if (mobileBtn && nav) {
      mobileBtn.addEventListener('click', () => {
        nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
      });
    }
  }

  addContactForm() {
    const form = document.querySelector('.contact-form form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        console.log('Form submitted:', data);
        alert('Thank you for your message! I will get back to you soon.');
        form.reset();
      });
    }
  }

  addCarouselFunctionality() {
    const carousel = document.getElementById('carousel-container');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const indicators = document.querySelectorAll('.indicator');

    if (!carousel || !prevBtn || !nextBtn) {
      return; // No carousel found
    }

    const propertyCards = carousel.querySelectorAll('.property-card');
    const totalSlides = propertyCards.length;
    let currentSlide = 0;

    function updateCarousel() {
      const propertyCard = carousel.querySelector('.property-card');
      if (!propertyCard) return;

      const slideWidth = propertyCard.offsetWidth + 32; // card width + gap
      const containerWidth = carousel.parentElement.offsetWidth;
      const visibleSlides = Math.max(1, Math.floor(containerWidth / slideWidth));
      const maxSlide = Math.max(0, totalSlides - visibleSlides);

      // Wrap around logic
      if (currentSlide < 0) {
        currentSlide = maxSlide;
      } else if (currentSlide > maxSlide) {
        currentSlide = 0;
      }

      carousel.style.transform = `translateX(-${currentSlide * slideWidth}px)`;

      // Remove disabled states since we wrap around
      prevBtn.disabled = false;
      nextBtn.disabled = false;

      indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentSlide);
      });
    }

    function nextSlide() {
      const propertyCard = carousel.querySelector('.property-card');
      if (!propertyCard) return;

      const slideWidth = propertyCard.offsetWidth + 32;
      const containerWidth = carousel.parentElement.offsetWidth;
      const visibleSlides = Math.max(1, Math.floor(containerWidth / slideWidth));
      const maxSlide = Math.max(0, totalSlides - visibleSlides);

      currentSlide++;
      if (currentSlide > maxSlide) {
        currentSlide = 0; // Wrap to beginning
      }
      updateCarousel();
    }

    function prevSlide() {
      currentSlide--;
      if (currentSlide < 0) {
        const propertyCard = carousel.querySelector('.property-card');
        if (!propertyCard) return;

        const slideWidth = propertyCard.offsetWidth + 32;
        const containerWidth = carousel.parentElement.offsetWidth;
        const visibleSlides = Math.max(1, Math.floor(containerWidth / slideWidth));
        const maxSlide = Math.max(0, totalSlides - visibleSlides);

        currentSlide = maxSlide; // Wrap to end
      }
      updateCarousel();
    }

    function goToSlide(slideIndex) {
      const propertyCard = carousel.querySelector('.property-card');
      if (!propertyCard) return;

      const slideWidth = propertyCard.offsetWidth + 32;
      const containerWidth = carousel.parentElement.offsetWidth;
      const visibleSlides = Math.max(1, Math.floor(containerWidth / slideWidth));
      const maxSlide = Math.max(0, totalSlides - visibleSlides);

      currentSlide = Math.min(slideIndex, maxSlide);
      updateCarousel();
    }

    // Add event listeners
    prevBtn.addEventListener('click', function(e) {
      e.preventDefault();
      prevSlide();
    });

    nextBtn.addEventListener('click', function(e) {
      e.preventDefault();
      nextSlide();
    });

    indicators.forEach((indicator, index) => {
      indicator.addEventListener('click', function(e) {
        e.preventDefault();
        goToSlide(index);
      });
    });

    window.addEventListener('resize', updateCarousel);

    // Initialize
    updateCarousel();
  }

  addPageLoadAnimations() {
    // Add global styles for page load animations
    const style = document.createElement('style');
    style.textContent = `
      @keyframes fadeInSection {
        from {
          opacity: 0;
          transform: translateY(50px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes slideInFromBottom {
        from {
          opacity: 0;
          transform: translateY(100px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes bounceIn {
        0% {
          opacity: 0;
          transform: scale(0.3);
        }
        50% {
          opacity: 1;
          transform: scale(1.05);
        }
        70% {
          transform: scale(0.9);
        }
        100% {
          opacity: 1;
          transform: scale(1);
        }
      }

      @keyframes ripple {
        0% {
          transform: scale(0);
          opacity: 1;
        }
        100% {
          transform: scale(4);
          opacity: 0;
        }
      }

      .animate-on-scroll {
        opacity: 0;
        transition: all 0.6s ease-out;
      }

      .animate-on-scroll.visible {
        opacity: 1;
        animation: fadeInSection 0.8s ease-out forwards;
      }

      .section {
        opacity: 0;
        animation: fadeInSection 0.8s ease-out forwards;
      }

      .section:nth-child(2) { animation-delay: 0.2s; }
      .section:nth-child(3) { animation-delay: 0.4s; }
      .section:nth-child(4) { animation-delay: 0.6s; }
      .section:nth-child(5) { animation-delay: 0.8s; }
      .section:nth-child(6) { animation-delay: 1.0s; }

      .property-card {
        transition: all 0.3s ease;
      }

      .property-card:hover {
        animation: bounceIn 0.6s ease;
      }

      .btn {
        position: relative;
        overflow: hidden;
      }

      .btn::before {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 0;
        height: 0;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 50%;
        transform: translate(-50%, -50%);
        transition: width 0.6s, height 0.6s;
      }

      .btn:active::before {
        width: 300px;
        height: 300px;
      }

      body {
        overflow-x: hidden;
      }

      .parallax-bg {
        animation: float 15s ease-in-out infinite;
      }

      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-20px); }
      }
    `;
    document.head.appendChild(style);

    // Create intersection observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    // Observe all sections for scroll animations
    document.querySelectorAll('.section').forEach(section => {
      section.classList.add('animate-on-scroll');
      observer.observe(section);
    });

    // Add staggered animation to property cards
    const propertyCards = document.querySelectorAll('.property-card');
    propertyCards.forEach((card, index) => {
      card.style.animationDelay = `${index * 0.1}s`;
    });

    // Add loading screen fade out
    setTimeout(() => {
      document.body.style.opacity = '1';
      document.body.style.transition = 'opacity 0.5s ease-in';
    }, 100);

    // Add subtle parallax effect to background elements
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const parallax = document.querySelector('.hero::before');
      if (parallax) {
        const speed = scrolled * 0.5;
        parallax.style.transform = `translateY(${speed}px)`;
      }
    });
  }

  addFloatingMessagePopup() {
    // Create the floating popup HTML
    const popup = document.createElement('div');
    popup.innerHTML = `
      <div id="floating-message-popup" class="floating-popup">
        <div class="popup-content">
          <button class="popup-close" aria-label="Close">×</button>
          <div class="popup-icon">💬</div>
          <h4>Send me a message!</h4>
          <p>Have questions? I'm here to help!</p>
          <button class="popup-btn" onclick="document.querySelector('#contact').scrollIntoView({behavior: 'smooth'})">
            Contact Me
          </button>
        </div>
      </div>
    `;

    // Add styles for the popup
    const style = document.createElement('style');
    style.textContent = `
      .floating-popup {
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 1000;
        max-width: 280px;
        background: white;
        border-radius: 16px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
        transform: translateY(100px);
        opacity: 0;
        transition: all 0.3s ease;
        border: 1px solid rgba(0, 0, 0, 0.1);
      }

      .floating-popup.visible {
        transform: translateY(0);
        opacity: 1;
      }

      .floating-popup.hidden {
        transform: translateY(100px);
        opacity: 0;
        pointer-events: none;
      }

      .popup-content {
        padding: 20px;
        text-align: center;
        position: relative;
      }

      .popup-close {
        position: absolute;
        top: 8px;
        right: 12px;
        background: none;
        border: none;
        font-size: 24px;
        color: #666;
        cursor: pointer;
        line-height: 1;
        transition: color 0.2s ease;
      }

      .popup-close:hover {
        color: #333;
      }

      .popup-icon {
        font-size: 2.5rem;
        margin-bottom: 8px;
        animation: bounce 2s infinite;
      }

      @keyframes bounce {
        0%, 20%, 50%, 80%, 100% {
          transform: translateY(0);
        }
        40% {
          transform: translateY(-10px);
        }
        60% {
          transform: translateY(-5px);
        }
      }

      .floating-popup h4 {
        margin: 0 0 8px 0;
        color: var(--primary-color);
        font-size: 1.2rem;
        font-weight: 700;
      }

      .floating-popup p {
        margin: 0 0 16px 0;
        color: #666;
        font-size: 0.9rem;
        line-height: 1.4;
      }

      .popup-btn {
        background: var(--primary-color);
        color: white;
        border: none;
        padding: 12px 24px;
        border-radius: 8px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        font-size: 0.9rem;
      }

      .popup-btn:hover {
        background: var(--primary-dark);
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
      }

      @media (max-width: 768px) {
        .floating-popup {
          bottom: 16px;
          right: 16px;
          left: 16px;
          max-width: none;
        }
      }

      @media (max-width: 480px) {
        .floating-popup {
          bottom: 12px;
          right: 12px;
          left: 12px;
        }

        .popup-content {
          padding: 16px;
        }

        .popup-icon {
          font-size: 2rem;
        }

        .floating-popup h4 {
          font-size: 1.1rem;
        }

        .floating-popup p {
          font-size: 0.85rem;
        }
      }
    `;

    // Append styles and popup to document
    document.head.appendChild(style);
    document.body.appendChild(popup);

    const floatingPopup = document.getElementById('floating-message-popup');
    const closeBtn = floatingPopup.querySelector('.popup-close');

    // Show popup after a delay
    setTimeout(() => {
      floatingPopup.classList.add('visible');
    }, 3000); // Show after 3 seconds

    // Close popup functionality
    closeBtn.addEventListener('click', () => {
      floatingPopup.classList.add('hidden');
      localStorage.setItem('popupClosed', 'true');
    });

    // Check if popup was previously closed
    if (localStorage.getItem('popupClosed') === 'true') {
      floatingPopup.classList.add('hidden');
      return;
    }

    // Hide popup when scrolling to contact section
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            floatingPopup.classList.add('hidden');
          } else if (!localStorage.getItem('popupClosed')) {
            floatingPopup.classList.remove('hidden');
            floatingPopup.classList.add('visible');
          }
        });
      }, { threshold: 0.3 });

      observer.observe(contactSection);
    }

    // Auto-hide after 30 seconds if not interacted with
    setTimeout(() => {
      if (!localStorage.getItem('popupClosed')) {
        floatingPopup.classList.add('hidden');
      }
    }, 30000);
  }

  updateConfig(newConfig) {
    this.config = this.mergeConfig(this.config, newConfig);
    this.applyTheme();
    this.render();
  }

  getConfig() {
    return JSON.parse(JSON.stringify(this.config));
  }
}

export { defaultConfig };