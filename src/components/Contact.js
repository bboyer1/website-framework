export function createContact(config) {
  return `
    <section id="contact" class="section">
      <style>
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: start;
        }
        
        .contact-info {
          background: var(--bg-light);
          padding: 2rem;
          border-radius: 1rem;
        }
        
        .contact-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2rem;
          padding: 1rem;
          background: white;
          border-radius: 0.5rem;
          box-shadow: var(--shadow);
        }
        
        .contact-icon {
          width: 50px;
          height: 50px;
          background: var(--primary-color);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.25rem;
        }
        
        .contact-details h4 {
          margin: 0 0 0.25rem 0;
          color: var(--text-color);
        }
        
        .contact-details p {
          margin: 0;
          color: var(--text-light);
        }
        
        .contact-form {
          background: white;
          padding: 2rem;
          border-radius: 1rem;
          box-shadow: var(--shadow);
        }
        
        .form-group {
          margin-bottom: 1.5rem;
        }
        
        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 600;
          color: var(--text-color);
        }
        
        .form-group input,
        .form-group select,
        .form-group textarea {
          width: 100%;
          padding: 0.75rem;
          border: 2px solid var(--border-color);
          border-radius: 0.5rem;
          font-size: 1rem;
          transition: border-color 0.3s ease;
        }
        
        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--primary-color);
        }
        
        .form-group textarea {
          height: 120px;
          resize: vertical;
        }
        
        .social-links {
          display: flex;
          gap: 1rem;
          margin-top: 2rem;
        }
        
        .social-link {
          width: 50px;
          height: 50px;
          background: var(--primary-color);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          text-decoration: none;
          font-size: 1.25rem;
          transition: transform 0.3s ease;
        }
        
        .social-link:hover {
          transform: translateY(-3px);
          background-color: #1d4ed8;
        }
        
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
      </style>
      
      <div class="container">
        <h2 class="section-title">Get In Touch</h2>
        
        <div class="contact-grid">
          <div>
            <div class="contact-info">
              <h3 class="mb-4">Contact Information</h3>
              
              <div class="contact-item">
                <div class="contact-icon">📞</div>
                <div class="contact-details">
                  <h4>Phone</h4>
                  <p>${config.agent.phone}</p>
                </div>
              </div>
              
              <div class="contact-item">
                <div class="contact-icon">✉️</div>
                <div class="contact-details">
                  <h4>Email</h4>
                  <p>${config.agent.email}</p>
                </div>
              </div>
              
              <div class="contact-item">
                <div class="contact-icon">📍</div>
                <div class="contact-details">
                  <h4>Office</h4>
                  <p>${config.company.address}</p>
                </div>
              </div>
              
              <div class="contact-item">
                <div class="contact-icon">⏰</div>
                <div class="contact-details">
                  <h4>Hours</h4>
                  <p>Monday - Sunday: 8:00 AM - 8:00 PM</p>
                </div>
              </div>
            </div>
            
            ${Object.values(config.social).some(link => link) ? `
              <div class="social-links">
                ${config.social.facebook ? `<a href="${config.social.facebook}" class="social-link">📘</a>` : ''}
                ${config.social.instagram ? `<a href="${config.social.instagram}" class="social-link">📷</a>` : ''}
                ${config.social.linkedin ? `<a href="${config.social.linkedin}" class="social-link">💼</a>` : ''}
                ${config.social.twitter ? `<a href="${config.social.twitter}" class="social-link">🐦</a>` : ''}
              </div>
            ` : ''}
          </div>
          
          <div class="contact-form">
            <h3 class="mb-4">Send Me a Message</h3>
            <form>
              <div class="form-group">
                <label for="name">Full Name *</label>
                <input type="text" id="name" name="name" required>
              </div>
              
              <div class="form-group">
                <label for="email">Email Address *</label>
                <input type="email" id="email" name="email" required>
              </div>
              
              <div class="form-group">
                <label for="phone">Phone Number</label>
                <input type="tel" id="phone" name="phone">
              </div>
              
              <div class="form-group">
                <label for="interest">I'm Interested In</label>
                <select id="interest" name="interest">
                  <option value="">Select an option</option>
                  <option value="buying">Buying a Home</option>
                  <option value="selling">Selling My Home</option>
                  <option value="investment">Investment Properties</option>
                  <option value="market-analysis">Market Analysis</option>
                  <option value="consultation">Free Consultation</option>
                </select>
              </div>
              
              <div class="form-group">
                <label for="message">Message *</label>
                <textarea id="message" name="message" placeholder="Tell me about your real estate needs..." required></textarea>
              </div>
              
              <button type="submit" class="btn btn-primary" style="width: 100%;">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `;
}