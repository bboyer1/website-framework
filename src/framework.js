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