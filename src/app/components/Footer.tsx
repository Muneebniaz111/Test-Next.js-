import Image from 'next/image';

export default function Footer() {
  return (
    <footer>
      <div className="container-footer">
        {/* Newsletter Section */}
        <div className="footer-newsletter-section">
          <p className="footer-newsletter-title">Subscribe to our Newsletter!</p>
          <div className="newsletter-input-group">
            <input 
              type="email" 
              className="newsletter-input" 
              placeholder="Enter address"
            />
            <button className="newsletter-submit">→</button>
          </div>
        </div>

        {/* Contact Info Section */}
        <div className="footer-info-section">
          <div className="footer-info-block">
            <h4 className="footer-info-title">Head Office</h4>
            <p className="footer-info-text">802 BB Building, Al Baraha 1</p>
            <p className="footer-info-text">Dubai, UAE</p>
          </div>
          <div className="footer-info-block">
            <h4 className="footer-info-title">Email</h4>
            <p className="footer-info-text">hello@realestate.com</p>
          </div>
          <div className="footer-info-block">
            <h4 className="footer-info-title">Call Us</h4>
            <p className="footer-info-text">+1212-994-9885</p>
          </div>
        </div>

        {/* Links and Follow Section */}
        <div className="footer-links-wrapper">
          <div className="footer-link-group">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#search">Search</a></li>
              <li><a href="#agents">Agents</a></li>
              <li><a href="#simplified">Join</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#">Agent Portal</a></li>
            </ul>
          </div>
          <div className="footer-link-group">
            <h3>Follow</h3>
            <div className="footer-socials">
              <a href="#">Facebook</a>
              <a href="#">Instagram</a>
              <a href="#">YouTube</a>
              <a href="#">LinkedIn</a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <div className="footer-bottom-left">
            <div className="footer-logo-wrapper">
              <div className="footer-logo-bg">
                <Image 
                  src="/Aqareo.png" 
                  alt="Logo Background" 
                  className="footer-logo-icon"
                  width={120}
                  height={120}
                />
              </div>
              <div className="footer-logo-text-wrapper">
                <div className="footer-logo">AQAREO</div>
                <p className="footer-logo-text">Redefining Real Estate in UAE</p>
              </div>
            </div>
          </div>
          <div className="footer-bottom-links">
            <a href="#">Terms</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Fair Housing Policy</a>
            <a href="#">Operating Procedures</a>
            <a href="#">Data</a>
            <a href="#">Healthy Workplace Resources</a>
            <a href="#">CCPA</a>
            <a href="#">Site Map</a>
            <a href="#">Careers</a>
            <a href="#">Mobile</a>
            <a href="#">Real Estate</a>
            <a href="#">Copyright © 2026</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
