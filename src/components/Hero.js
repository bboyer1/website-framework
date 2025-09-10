export function createHero(config) {
  return `
    <section id="home" class="hero">
      <style>
        .hero {
          background: linear-gradient(135deg, var(--primary-color) 0%, #1e40af 100%);
          color: white;
          padding: 8rem 0 4rem;
          margin-top: 80px;
          position: relative;
          overflow: hidden;
        }
        
        .hero::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="2" fill="white" opacity="0.1"/></svg>') repeat;
          background-size: 50px 50px;
        }
        
        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: center;
          position: relative;
          z-index: 1;
        }
        
        .hero-text h1 {
          font-size: 3.5rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 1.5rem;
        }
        
        .hero-text .subtitle {
          font-size: 1.25rem;
          opacity: 0.9;
          margin-bottom: 2rem;
          line-height: 1.6;
        }
        
        .hero-buttons {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }
        
        .hero-image {
          text-align: center;
        }
        
        .agent-photo {
          width: 300px;
          height: 400px;
          border-radius: 12px;
          object-fit: cover;
          border: 6px solid white;
          box-shadow: var(--shadow-lg);
        }
        
        @media (max-width: 768px) {
          .hero {
            padding: 6rem 0 3rem;
          }
          
          .hero-content {
            grid-template-columns: 1fr;
            text-align: center;
          }
          
          .hero-text h1 {
            font-size: 2.5rem;
          }
          
          .agent-photo {
            width: 240px;
            height: 320px;
          }
        }
      </style>
      
      <div class="container">
        <div class="hero-content">
          <div class="hero-text">
            <h1>Find Your Dream Home with ${config.agent.name}</h1>
            <p class="subtitle">
              ${config.agent.bio} With ${config.agent.experience} of experience, 
              I'm here to make your real estate journey smooth and successful.
            </p>
            <div class="hero-buttons">
              <a href="#properties" class="btn btn-primary">View Properties</a>
              <a href="#contact" class="btn btn-secondary">Get In Touch</a>
            </div>
          </div>
          
          <div class="hero-image">
            <img src="${config.agent.photo}" alt="${config.agent.name}" class="agent-photo">
          </div>
        </div>
      </div>
    </section>
  `;
}