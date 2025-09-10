export function createServices(config) {
  const services = [
    {
      icon: "🏖️",
      title: "Beach Home Buying",
      description: "Expert guidance through coastal property purchases, including flood zone analysis and waterfront regulations."
    },
    {
      icon: "🌊",
      title: "Oceanfront Sales",
      description: "Strategic marketing for beach and waterfront properties with targeted coastal buyer networks."
    },
    {
      icon: "📊",
      title: "Coastal Market Analysis",
      description: "Comprehensive analysis of seasonal trends, rental potential, and coastal property valuations."
    },
    {
      icon: "🏨",
      title: "Vacation Rentals",
      description: "Specialized guidance for short-term rental investments, including Airbnb and VRBO opportunities."
    },
    {
      icon: "🏖️",
      title: "Resort Properties",
      description: "Expert knowledge of resort communities, golf course properties, and luxury coastal developments."
    },
    {
      icon: "⚓",
      title: "Waterfront Specialists",
      description: "Deep expertise in marsh-front, riverfront, and oceanfront properties with dock access."
    }
  ];

  return `
    <section id="services" class="section" style="background-color: var(--bg-light);">
      <style>
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }
        
        .service-card {
          background: white;
          padding: 2rem;
          border-radius: 1rem;
          text-align: center;
          box-shadow: var(--shadow);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .service-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-lg);
        }
        
        .service-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }
        
        .service-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-color);
          margin-bottom: 1rem;
        }
        
        .service-description {
          color: var(--text-light);
          line-height: 1.6;
        }
      </style>
      
      <div class="container">
        <h2 class="section-title">My Services</h2>
        
        <div class="services-grid">
          ${services.map(service => `
            <div class="service-card">
              <div class="service-icon">${service.icon}</div>
              <h3 class="service-title">${service.title}</h3>
              <p class="service-description">${service.description}</p>
            </div>
          `).join('')}
        </div>
        
        <div class="text-center" style="margin-top: 3rem;">
          <a href="#contact" class="btn btn-primary">Get Started Today</a>
        </div>
      </div>
    </section>
  `;
}