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
          animation: float 20s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-10px) translateX(5px); }
          50% { transform: translateY(-5px) translateX(-5px); }
          75% { transform: translateY(-15px) translateX(3px); }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .hero-image {
          text-align: center;
          animation: slideInLeft 1s ease-out;
        }

        .hero-text {
          animation: slideInRight 1s ease-out 0.3s both;
        }

        .hero-text h1 {
          font-size: 3.5rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          animation: fadeInUp 1s ease-out 0.6s both;
          position: relative;
          overflow: hidden;
        }

        .hero-text h1::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          animation: shimmer 2s ease-in-out 1.5s;
        }

        .hero-text .subtitle {
          font-size: 1.25rem;
          opacity: 0.9;
          margin-bottom: 2rem;
          line-height: 1.6;
          animation: fadeInUp 1s ease-out 0.9s both;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          animation: fadeInUp 1s ease-out 1.2s both;
        }

        .hero-buttons .btn {
          transition: all 0.3s ease;
        }

        .hero-buttons .btn:hover {
          transform: translateY(-3px) scale(1.05);
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        }

        .agent-photo {
          width: 300px;
          height: 400px;
          border-radius: 12px;
          object-fit: cover;
          border: 6px solid white;
          box-shadow: var(--shadow-lg);
          animation: scaleIn 1s ease-out 0.3s both;
          transition: all 0.3s ease;
        }

        .agent-photo:hover {
          transform: scale(1.05) rotate(2deg);
          box-shadow: 0 20px 40px rgba(0,0,0,0.3);
        }

        @media (max-width: 768px) {
          .hero {
            padding: 6rem 0 3rem;
          }

          .hero-content {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .hero-image {
            order: 1;
          }

          .hero-text {
            order: 2;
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
          <div class="hero-image">
            <img src="${config.agent.photo}" alt="${config.agent.name}" class="agent-photo">
          </div>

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
        </div>
      </div>
    </section>
  `;
}