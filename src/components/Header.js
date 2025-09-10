export function createHeader(config) {
  return `
    <header class="header">
      <style>
        .header {
          background: white;
          box-shadow: var(--shadow);
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
        }
        
        .header-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 0;
        }
        
        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--primary-color);
          text-decoration: none;
        }
        
        .logo img {
          height: 40px;
          width: auto;
        }
        
        .nav {
          display: flex;
          gap: 2rem;
          align-items: center;
        }
        
        .nav-link {
          color: var(--text-color);
          text-decoration: none;
          font-weight: 500;
          transition: color 0.3s ease;
        }
        
        .nav-link:hover {
          color: var(--primary-color);
        }
        
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          color: var(--text-color);
        }
        
        @media (max-width: 768px) {
          .nav {
            display: none;
          }
          
          .mobile-menu-btn {
            display: block;
          }
        }
      </style>
      
      <div class="container">
        <div class="header-content">
          <a href="#" class="logo">
            ${config.company.logo ? `<img src="${config.company.logo}" alt="${config.company.name}">` : ''}
            <span>${config.company.name}</span>
          </a>
          
          <nav class="nav">
            <a href="#home" class="nav-link">Home</a>
            <a href="#about" class="nav-link">About</a>
            <a href="#services" class="nav-link">Services</a>
            <a href="#properties" class="nav-link">Properties</a>
            <a href="#testimonials" class="nav-link">Testimonials</a>
            <a href="#contact" class="nav-link">Contact</a>
          </nav>
          
          <button class="mobile-menu-btn">☰</button>
        </div>
      </div>
    </header>
  `;
}