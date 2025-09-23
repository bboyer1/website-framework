export function createProperties(config) {
  const sampleProperties = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&h=300&fit=crop",
      price: "$485,000",
      address: "1247 Ocean Boulevard, Myrtle Beach",
      beds: 3,
      baths: 2.5,
      sqft: "1,850",
      status: "For Sale",
      features: "Ocean views, beach access, updated kitchen"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop",
      price: "$750,000",
      address: "892 Shore Drive, North Myrtle Beach",
      beds: 4,
      baths: 3,
      sqft: "2,400",
      status: "Under Contract",
      features: "Oceanfront condo, luxury finishes, pool"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=400&h=300&fit=crop",
      price: "$325,000",
      address: "456 Pine Lakes Drive, Myrtle Beach",
      beds: 2,
      baths: 2,
      sqft: "1,450",
      status: "Recently Sold",
      features: "Golf course views, gated community"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&h=300&fit=crop",
      price: "$925,000",
      address: "234 Plantation Drive, Pawleys Island",
      beds: 5,
      baths: 4.5,
      sqft: "3,200",
      status: "Just Listed",
      features: "Waterfront estate, private dock, marsh views"
    }
  ];

  return `
    <section id="properties" class="section">
      <style>
        .properties-carousel {
          position: relative;
          overflow: hidden;
          margin: 0 -1rem;
        }

        .carousel-container {
          display: flex;
          transition: transform 0.3s ease;
          gap: 2rem;
          padding: 0 1rem;
        }

        .property-card {
          background: white;
          border-radius: 1rem;
          overflow: hidden;
          box-shadow: var(--shadow);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          min-width: 350px;
          flex-shrink: 0;
        }

        .property-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-lg);
        }

        .property-image {
          width: 100%;
          height: 250px;
          object-fit: cover;
        }

        .property-content {
          padding: 1.5rem;
        }

        .property-price {
          font-size: 1.75rem;
          font-weight: 800;
          color: var(--primary-color);
          margin-bottom: 0.5rem;
        }

        .property-address {
          color: var(--text-light);
          margin-bottom: 1rem;
          font-size: 0.95rem;
        }

        .property-details {
          display: flex;
          justify-content: space-between;
          margin-bottom: 1rem;
          padding: 1rem;
          background: var(--bg-light);
          border-radius: 0.5rem;
        }

        .detail-item {
          text-align: center;
        }

        .detail-number {
          font-weight: 700;
          color: var(--text-color);
          display: block;
        }

        .detail-label {
          font-size: 0.75rem;
          color: var(--text-light);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .property-status {
          display: inline-block;
          padding: 0.25rem 0.75rem;
          border-radius: 9999px;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .status-sale {
          background: #dcfce7;
          color: #166534;
        }

        .status-contract {
          background: #fef3c7;
          color: #92400e;
        }

        .status-sold {
          background: #fee2e2;
          color: #991b1b;
        }

        .status-listed {
          background: #dbeafe;
          color: #1d4ed8;
        }

        .carousel-controls {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-top: 2rem;
        }

        .carousel-btn {
          background: var(--primary-color);
          color: white;
          border: none;
          border-radius: 50%;
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 1.2rem;
        }

        .carousel-btn:hover {
          background: var(--primary-dark);
          transform: scale(1.1);
        }

        .carousel-btn:disabled {
          background: #ccc;
          cursor: not-allowed;
          transform: none;
        }

        .carousel-indicators {
          display: flex;
          justify-content: center;
          gap: 0.5rem;
          margin-top: 1rem;
        }

        .indicator {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #ddd;
          border: none;
          cursor: pointer;
          transition: background 0.3s ease;
        }

        .indicator.active {
          background: var(--primary-color);
        }

        .view-all-btn {
          text-align: center;
          margin-top: 3rem;
        }

        @media (max-width: 768px) {
          .property-card {
            min-width: 280px;
          }
        }
      </style>

      <div class="container">
        <h2 class="section-title">Featured Properties</h2>

        <div class="properties-carousel" id="properties-carousel">
          <div class="carousel-container" id="carousel-container">
            ${sampleProperties.map(property => `
              <div class="property-card">
                <img src="${property.image}" alt="${property.address}" class="property-image">
                <div class="property-content">
                  <div class="property-price">${property.price}</div>
                  <div class="property-address">${property.address}</div>

                  <div class="property-details">
                    <div class="detail-item">
                      <span class="detail-number">${property.beds}</span>
                      <span class="detail-label">Beds</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-number">${property.baths}</span>
                      <span class="detail-label">Baths</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-number">${property.sqft}</span>
                      <span class="detail-label">Sq Ft</span>
                    </div>
                  </div>

                  <span class="property-status ${
                    property.status === 'For Sale' ? 'status-sale' :
                    property.status === 'Under Contract' ? 'status-contract' :
                    property.status === 'Just Listed' ? 'status-listed' :
                    property.status === 'Recently Sold' ? 'status-sold' : 'status-sold'
                  }">
                    ${property.status}
                  </span>
                </div>
              </div>
            `).join('')}
          </div>

          <div class="carousel-controls">
            <button class="carousel-btn" id="prev-btn">‹</button>
            <button class="carousel-btn" id="next-btn">›</button>
          </div>

          <div class="carousel-indicators" id="carousel-indicators">
            ${sampleProperties.map((_, index) => `
              <button class="indicator ${index === 0 ? 'active' : ''}" data-slide="${index}"></button>
            `).join('')}
          </div>
        </div>

        <div class="view-all-btn">
          <a href="#contact" class="btn btn-primary">View All Properties</a>
        </div>
      </div>
    </section>
  `;
}