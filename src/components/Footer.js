export function createFooter(config) {
  return `
    <footer class="footer">
      <style>
        .footer {
          background: var(--text-color);
          color: white;
          padding: 3rem 0 1rem;
        }
        
        .footer-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-bottom: 2rem;
        }
        
        .footer-section h4 {
          margin-bottom: 1rem;
          color: white;
        }
        
        .footer-section p,
        .footer-section a {
          color: #d1d5db;
          text-decoration: none;
          line-height: 1.6;
        }
        
        .footer-section a:hover {
          color: white;
        }
        
        .footer-links {
          list-style: none;
          padding: 0;
        }
        
        .footer-links li {
          margin-bottom: 0.5rem;
        }
        
        .footer-bottom {
          border-top: 1px solid #374151;
          padding-top: 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }
        
        .footer-bottom p {
          margin: 0;
          color: #9ca3af;
          font-size: 0.875rem;
        }
        
        .footer-social {
          display: flex;
          gap: 1rem;
        }
        
        .footer-social a {
          width: 40px;
          height: 40px;
          background: #374151;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          text-decoration: none;
          transition: background-color 0.3s ease;
        }
        
        .footer-social a:hover {
          background: var(--primary-color);
        }
        
        @media (max-width: 768px) {
          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }
        }
      </style>
      
      <div class="container">
        <div class="footer-content">
          <div class="footer-section">
            <h4>${config.agent.name}</h4>
            <p>${config.agent.title}</p>
            <p>${config.company.name}</p>
            <p>${config.company.address}</p>
            <p>License: ${config.agent.license}</p>
          </div>
          
          <div class="footer-section">
            <h4>Contact</h4>
            <p>Phone: ${config.agent.phone}</p>
            <p>Email: ${config.agent.email}</p>
            <p>Available 7 days a week</p>
          </div>
          
          <div class="footer-section">
            <h4>Services</h4>
            <ul class="footer-links">
              <li><a href="#services">Home Buying</a></li>
              <li><a href="#services">Home Selling</a></li>
              <li><a href="#services">Market Analysis</a></li>
              <li><a href="#services">Investment Properties</a></li>
              <li><a href="#contact">Free Consultation</a></li>
            </ul>
          </div>
          
          <div class="footer-section">
            <h4>Resources</h4>
            <ul class="footer-links">
              <li><a href="#properties">Current Listings</a></li>
              <li><a href="#about">About Me</a></li>
              <li><a href="#testimonials">Client Reviews</a></li>
              <li><a href="#contact">Get Started</a></li>
            </ul>
          </div>
        </div>
        
        <div class="footer-bottom">
          <p>&copy; ${new Date().getFullYear()} ${config.agent.name} - ${config.company.name}. All rights reserved.</p>
          
          ${Object.values(config.social).some(link => link) ? `
            <div class="footer-social">
              ${config.social.facebook ? `<a href="${config.social.facebook}">📘</a>` : ''}
              ${config.social.instagram ? `<a href="${config.social.instagram}">📷</a>` : ''}
              ${config.social.linkedin ? `<a href="${config.social.linkedin}">💼</a>` : ''}
              ${config.social.twitter ? `<a href="${config.social.twitter}">🐦</a>` : ''}
            </div>
          ` : ''}
        </div>
      </div>
    </footer>
  `;
}