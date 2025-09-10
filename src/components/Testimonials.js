export function createTestimonials(config) {
  const testimonials = [
    {
      name: "Jennifer & Mark Thompson",
      location: "Ocean Boulevard Home Sellers",
      text: config.agent.name + " made selling our beach home so much easier than we expected. Her marketing strategy got us multiple offers within a week, and she negotiated $45,000 above asking price. Her knowledge of the Myrtle Beach oceanfront market was incredible!",
      rating: 5
    },
    {
      name: "Carlos & Maria Rodriguez",
      location: "First-Time Beach Home Buyers",
      text: "As first-time buyers looking for a vacation home, we were overwhelmed by the coastal market options. " + config.agent.name + " patiently walked us through every step and helped us find the perfect beach condo in North Myrtle Beach within our budget.",
      rating: 5
    },
    {
      name: "David Kim",
      location: "Investment Property Owner",
      text: "I've purchased 4 rental properties with " + config.agent.name + " over the past 3 years in the Myrtle Beach area. Her analysis of vacation rental markets and seasonal trends has been invaluable for my Airbnb portfolio.",
      rating: 5
    },
    {
      name: "Linda & Robert Chen",
      location: "Luxury Waterfront Buyers",
      text: "After working with two other agents, we found " + config.agent.name + ". Her expertise in luxury waterfront properties was exactly what we needed. She found us a stunning marsh-front home in Pawleys Island with the views we dreamed of.",
      rating: 5
    }
  ];

  return `
    <section id="testimonials" class="section" style="background-color: var(--bg-light);">
      <style>
        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }
        
        .testimonial-card {
          background: white;
          padding: 2rem;
          border-radius: 1rem;
          box-shadow: var(--shadow);
          position: relative;
        }
        
        .testimonial-card::before {
          content: '"';
          position: absolute;
          top: -10px;
          left: 20px;
          font-size: 4rem;
          color: var(--primary-color);
          opacity: 0.3;
          font-family: Georgia, serif;
        }
        
        .testimonial-text {
          margin-bottom: 1.5rem;
          line-height: 1.6;
          color: var(--text-color);
          font-style: italic;
        }
        
        .testimonial-author {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        
        .author-info h4 {
          margin: 0;
          color: var(--text-color);
          font-weight: 600;
        }
        
        .author-info p {
          margin: 0;
          color: var(--text-light);
          font-size: 0.875rem;
        }
        
        .rating {
          display: flex;
          gap: 0.25rem;
          margin-bottom: 1rem;
        }
        
        .star {
          color: #fbbf24;
          font-size: 1.25rem;
        }
        
        .cta-section {
          text-align: center;
          margin-top: 3rem;
          padding: 3rem;
          background: white;
          border-radius: 1rem;
          box-shadow: var(--shadow);
        }
        
        .cta-section h3 {
          font-size: 2rem;
          margin-bottom: 1rem;
          color: var(--text-color);
        }
        
        .cta-section p {
          font-size: 1.125rem;
          color: var(--text-light);
          margin-bottom: 2rem;
        }
      </style>
      
      <div class="container">
        <h2 class="section-title">What My Clients Say</h2>
        
        <div class="testimonials-grid">
          ${testimonials.map(testimonial => `
            <div class="testimonial-card">
              <div class="rating">
                ${Array(testimonial.rating).fill('★').map(() => '<span class="star">★</span>').join('')}
              </div>
              <p class="testimonial-text">${testimonial.text}</p>
              <div class="testimonial-author">
                <div class="author-info">
                  <h4>${testimonial.name}</h4>
                  <p>${testimonial.location}</p>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
        
        <div class="cta-section">
          <h3>Ready to Start Your Real Estate Journey?</h3>
          <p>Join hundreds of satisfied clients who have trusted me with their real estate needs.</p>
          <a href="#contact" class="btn btn-primary">Get Your Free Consultation</a>
        </div>
      </div>
    </section>
  `;
}