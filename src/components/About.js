export function createAbout(config) {
  return `
    <section id="about" class="section">
      <style>
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 4rem;
          align-items: start;
        }
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
          margin-top: 2rem;
        }
        
        .stat-item {
          text-align: center;
          padding: 1.5rem;
          background: var(--bg-light);
          border-radius: 0.75rem;
        }
        
        .stat-number {
          font-size: 2.5rem;
          font-weight: 800;
          color: var(--primary-color);
          display: block;
        }
        
        .stat-label {
          font-size: 0.875rem;
          color: var(--text-light);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        
        .credentials {
          margin-top: 2rem;
          padding: 1.5rem;
          background: var(--bg-light);
          border-radius: 0.75rem;
        }
        
        .credentials h4 {
          color: var(--primary-color);
          margin-bottom: 1rem;
        }
        
        .credentials p {
          color: var(--text-light);
          font-size: 0.875rem;
        }
        
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          
          .stats-grid {
            grid-template-columns: 1fr;
          }
        }
      </style>
      
      <div class="container">
        <h2 class="section-title">About ${config.agent.name}</h2>
        
        <div class="about-grid">
          <div>
            <div class="stats-grid">
              <div class="stat-item">
                <span class="stat-number"><strong>200+</strong></span>
                <span class="stat-label">Homes Sold</span>
              </div>
              <div class="stat-item">
                <span class="stat-number"><strong>$120M+</strong></span>
                <span class="stat-label">In Sales</span>
              </div>
              <div class="stat-item">
                <span class="stat-number">99%</span>
                <span class="stat-label">Client Satisfaction</span>
              </div>
              <div class="stat-item">
                <span class="stat-number">${config.agent.experience}</span>
                <span class="stat-label">Experience</span>
              </div>
            </div>
            
            <div class="credentials">
              <h4>Professional Credentials</h4>
              <p><strong>License:</strong> ${config.agent.license}</p>
              <p><strong>Designations:</strong> CRS (Certified Residential Specialist)</p>
              <p><strong>Specializations:</strong> Coastal Properties, Vacation Rentals, Luxury Waterfront Homes</p>
              <p><strong>Memberships:</strong> National Association of REALTORS®, Coastal Carolina Association of REALTORS®</p>
            </div>
          </div>
          
          <div>
            <h3 class="mb-4">Your Trusted Real Estate Professional</h3>
            <p class="mb-4">
              ${config.agent.bio} I understand that buying or selling coastal property in the Myrtle Beach area requires expertise in unique market dynamics, seasonal trends, and waterfront regulations.
            </p>
            
            <p class="mb-4">
              My approach is built on providing exceptional service through coastal market expertise, strategic pricing, and skilled negotiation. I leverage cutting-edge marketing technology and my deep network of local professionals to achieve the best outcomes for my clients.
            </p>
            
            <p class="mb-4">
              As a longtime Myrtle Beach resident, I have intimate knowledge of our coastal communities - from the bustling Grand Strand to the tranquil charm of Pawleys Island. This local expertise, combined with my proven track record, ensures you receive the highest level of service whether you're buying a beach home, vacation rental, or permanent residence.
            </p>
            
            <h4 class="mb-2 text-primary">Why Choose Me?</h4>
            <ul style="list-style: none; padding: 0;">
              <li style="margin-bottom: 0.5rem;">✓ CRS designation - top <strong>3%</strong> of all REALTORS®</li>
              <li style="margin-bottom: 0.5rem;">✓ <strong>$120M+</strong> in coastal property sales over <strong>8 years</strong></li>
              <li style="margin-bottom: 0.5rem;">✓ Expert in Myrtle Beach & Grand Strand markets</li>
              <li style="margin-bottom: 0.5rem;">✓ Specialist in vacation rental investments</li>
              <li style="margin-bottom: 0.5rem;">✓ Available 7 days a week during peak season</li>
              <li style="margin-bottom: 0.5rem;">✓ Deep knowledge of flood zones & coastal regulations</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  `;
}