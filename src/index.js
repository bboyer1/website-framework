import { RealEstateFramework } from './framework.js';
import sarahPhoto from './assets/images/sarah-johnson.jpg';

const customConfig = {
  agent: {
    name: "Sarah Mitchell",
    title: "Licensed REALTOR® | CRS Designation",
    phone: "(555) 847-9200",
    email: "sarah@mitchellrealestate.com",
    photo: sarahPhoto,
    bio: "Hi, I'm Sarah Mitchell, and I've been helping families find their perfect home in the Myrtle Beach area for over 8 years. As a licensed REALTOR® with the CRS (Certified Residential Specialist) designation, I've successfully guided over <strong>200+ clients</strong> through their real estate journey. What sets me apart is my commitment to educating and supporting my clients through every step of the process - whether you're a first-time homebuyer looking for a beach getaway or selling your coastal property.",
    license: "SC License #102084567",
    experience: "8+ years"
  },
  company: {
    name: "Mitchell Real Estate Group",
    logo: "",
    address: "1423 21st Avenue North, Myrtle Beach, SC 29577"
  },
  branding: {
    primaryColor: "#2563eb",
    secondaryColor: "#64748b", 
    accentColor: "#dc2626"
  },
  social: {
    facebook: "https://facebook.com/sarahmitchellrealty",
    instagram: "https://instagram.com/sarahmitchellrealty",
    linkedin: "https://linkedin.com/in/sarahmitchellrealty"
  }
};

const framework = new RealEstateFramework(customConfig);
framework.render();

window.framework = framework;