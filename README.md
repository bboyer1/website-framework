# Real Estate Website Framework

A customizable, responsive website framework specifically designed for real estate agents. Build professional websites quickly with pre-built components and easy customization options.

## Features

- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Pre-built Components** - Header, hero section, about, services, properties, testimonials, contact
- **Easy Customization** - Simple configuration system for agent details, branding, and features
- **Modern Design** - Clean, professional styling that converts visitors to clients
- **SEO Ready** - Semantic HTML structure for better search engine visibility
- **Theme System** - Multiple pre-built themes to choose from

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Open in browser**
   Navigate to `http://localhost:3000`

## Basic Usage

```javascript
import { RealEstateFramework } from './framework.js';

// Create with default configuration
const framework = new RealEstateFramework();
framework.render();

// Or customize with your agent details
const customConfig = {
  agent: {
    name: "Your Name",
    title: "Real Estate Professional",
    phone: "(555) 123-4567",
    email: "you@example.com",
    photo: "/path/to/your/photo.jpg",
    bio: "Your professional bio here",
    license: "License #123456",
    experience: "10+ years"
  },
  company: {
    name: "Your Brokerage",
    address: "123 Main St, City, State 12345"
  },
  branding: {
    primaryColor: "#2563eb",
    secondaryColor: "#64748b",
    accentColor: "#dc2626"
  }
};

const framework = new RealEstateFramework(customConfig);
framework.render();
```

## Configuration Options

### Agent Information
```javascript
agent: {
  name: "Agent Name",
  title: "Real Estate Professional", 
  phone: "(555) 123-4567",
  email: "agent@example.com",
  photo: "/assets/agent-photo.jpg",
  bio: "Professional bio",
  license: "License #12345678",
  experience: "10+ years"
}
```

### Company Information
```javascript
company: {
  name: "Real Estate Company",
  logo: "/assets/company-logo.png",
  address: "123 Main St, City, State 12345"
}
```

### Branding & Colors
```javascript
branding: {
  primaryColor: "#2563eb",    // Main brand color
  secondaryColor: "#64748b",  // Text and secondary elements
  accentColor: "#dc2626",     // Call-to-action elements
  fontFamily: "Inter, sans-serif"
}
```

### Feature Toggles
```javascript
features: {
  showHero: true,
  showAbout: true,
  showServices: true,
  showTestimonials: true,
  showContact: true,
  showProperties: true
}
```

### Social Media Links
```javascript
social: {
  facebook: "https://facebook.com/yourpage",
  instagram: "https://instagram.com/yourpage",
  linkedin: "https://linkedin.com/in/yourpage",
  twitter: "https://twitter.com/yourpage"
}
```

## Pre-built Themes

Apply a theme using the themes utility:

```javascript
import { themes, applyTheme } from './config/themes.js';

// Available themes: classic, luxury, modern, warm, professional
applyTheme('luxury', framework);
```

## Customization Utilities

Use the FrameworkCustomizer for advanced customization:

```javascript
import { FrameworkCustomizer } from './utils/customization.js';

const customizer = new FrameworkCustomizer(framework);

// Update agent information
customizer.setAgentInfo({
  name: "New Agent Name",
  phone: "(555) 987-6543"
});

// Change colors
customizer.setCustomColors({
  primaryColor: "#1f2937",
  accentColor: "#f59e0b"
});

// Toggle features
customizer.toggleFeature('showTestimonials', false);

// Export configuration
const configJson = customizer.exportConfig();

// Generate downloadable config file
customizer.generateConfigFile('my-agent-config.js');
```

## Component Structure

The framework includes these main components:

- **Header** - Navigation and branding
- **Hero** - Main banner with agent photo and call-to-action
- **About** - Agent biography and credentials
- **Services** - Real estate services offered
- **Properties** - Featured property listings
- **Testimonials** - Client reviews and success stories
- **Contact** - Contact form and information
- **Footer** - Additional links and information

## Responsive Design

All components are fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` folder, ready for deployment.

## Examples

See the `src/index.js` file for a complete example of framework usage.

## License

MIT License - feel free to use this framework for your real estate websites.