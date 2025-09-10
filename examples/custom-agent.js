// Example: Custom agent configuration
import { RealEstateFramework } from '../src/framework.js';
import { FrameworkCustomizer } from '../src/utils/customization.js';

// Example 1: Luxury Real Estate Agent
const luxuryAgentConfig = {
  agent: {
    name: "Alexandra Sterling",
    title: "Luxury Real Estate Specialist",
    phone: "(555) 999-8888",
    email: "alexandra@sterlingluxury.com",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face",
    bio: "Specializing in luxury properties and high-end residential sales",
    license: "License #LUX789012",
    experience: "20+ years"
  },
  company: {
    name: "Sterling Luxury Properties",
    logo: "/assets/sterling-logo.png",
    address: "1500 Park Avenue, Beverly Hills, CA 90210"
  },
  branding: {
    primaryColor: "#1f2937",
    secondaryColor: "#6b7280", 
    accentColor: "#d97706",
    fontFamily: "Playfair Display, serif"
  },
  features: {
    showHero: true,
    showAbout: true,
    showServices: true,
    showTestimonials: true,
    showContact: true,
    showProperties: true
  },
  social: {
    instagram: "https://instagram.com/sterlingluxury",
    linkedin: "https://linkedin.com/in/alexandrasterling"
  }
};

// Example 2: First-Time Buyer Specialist
const firstTimeBuyerConfig = {
  agent: {
    name: "Mike Rodriguez",
    title: "First-Time Buyer Specialist",
    phone: "(555) 123-HOME",
    email: "mike@homestartrealtor.com",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    bio: "Helping first-time buyers navigate the real estate market with confidence",
    license: "License #FTB456789",
    experience: "8+ years"
  },
  company: {
    name: "HomeStart Realty",
    address: "789 Community Blvd, Austin, TX 78701"
  },
  branding: {
    primaryColor: "#059669",
    secondaryColor: "#6b7280",
    accentColor: "#2563eb",
    fontFamily: "Inter, sans-serif"
  },
  social: {
    facebook: "https://facebook.com/mikerodriguezrealtor",
    instagram: "https://instagram.com/homestartrealtor",
    linkedin: "https://linkedin.com/in/mikerodriguezrealtor"
  }
};

// Example 3: Investment Property Specialist
const investmentSpecialistConfig = {
  agent: {
    name: "Jennifer Chen",
    title: "Investment Property Advisor",
    phone: "(555) 888-INVEST",
    email: "jennifer@investmentprorealty.com",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face",
    bio: "Maximizing ROI through strategic real estate investments",
    license: "License #INV345678",
    experience: "12+ years"
  },
  company: {
    name: "Investment Pro Realty",
    address: "456 Financial District, San Francisco, CA 94111"
  },
  branding: {
    primaryColor: "#0ea5e9",
    secondaryColor: "#64748b",
    accentColor: "#f59e0b",
    fontFamily: "Poppins, sans-serif"
  },
  social: {
    linkedin: "https://linkedin.com/in/jennifercheninvestments",
    twitter: "https://twitter.com/jcheninvestments"
  }
};

// Usage examples:

// 1. Create luxury agent website
function createLuxuryAgentSite() {
  const framework = new RealEstateFramework(luxuryAgentConfig);
  framework.render('luxury-agent-container');
  return framework;
}

// 2. Create first-time buyer specialist site
function createFirstTimeBuyerSite() {
  const framework = new RealEstateFramework(firstTimeBuyerConfig);
  framework.render('first-time-buyer-container');
  return framework;
}

// 3. Create investment specialist site with customization
function createInvestmentSpecialistSite() {
  const framework = new RealEstateFramework(investmentSpecialistConfig);
  const customizer = new FrameworkCustomizer(framework);
  
  // Customize further
  customizer.toggleFeature('showTestimonials', false);
  customizer.setCustomColors({
    accentColor: "#dc2626" // Red for urgency in investment decisions
  });
  
  framework.render('investment-specialist-container');
  return { framework, customizer };
}

// Export configurations for reuse
export {
  luxuryAgentConfig,
  firstTimeBuyerConfig,
  investmentSpecialistConfig,
  createLuxuryAgentSite,
  createFirstTimeBuyerSite,
  createInvestmentSpecialistSite
};