import React from 'react'

const Landing = () => {
  return (
    <div>
      <nav className="navbar">
        <div className="logo">ExpiryTracker</div>
        <div className="nav-links">
          <a href="login.html">Login</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>Track Food Expiry & Warranties Smart Way</h1>
          <p>Never let your food go to waste or miss a warranty claim again. Our smart tracking system helps you manage expiration dates and warranty periods efficiently.</p>
          <a href="login.html" className="cta-button">Get Started Free</a>
        </div>
      </section>

      <section className="features" id="features">
        <div className="feature-card">
          <i className="fas fa-clock"></i>
          <h3>Expiry Tracking</h3>
          <p>Get timely notifications before your food items expire. Reduce waste and save money.</p>
        </div>
        <div className="feature-card">
          <i className="fas fa-shield-alt"></i>
          <h3>Warranty Management</h3>
          <p>Keep all your warranty information in one place. Never miss a claim period again.</p>
        </div>
        <div className="feature-card">
          <i className="fas fa-mobile-alt"></i>
          <h3>Mobile App</h3>
          <p>Access your tracking information anywhere, anytime with our mobile app.</p>
        </div>
        <div className="feature-card">
          <i className="fas fa-bell"></i>
          <h3>Smart Notifications</h3>
          <p>Receive customized alerts through email, SMS, or push notifications.</p>
        </div>
        <div className="feature-card">
          <i className="fas fa-hands-helping"></i>
          <h3>Donation Matching</h3>
          <p>Connect with local NGOs and food banks to donate food before expiry. Make a difference in your community.</p>
        </div>
        <div className="feature-card">
          <i className="fas fa-robot"></i>
          <h3>AI Recipe Suggestions</h3>
          <p>Get smart recipe recommendations based on your expiring ingredients. Turn potential waste into delicious meals.</p>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>ExpiryTracker</h4>
            <p>Making food waste and expired warranties a thing of the past.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="login.html">Login</a></li>
              <li><a href="login.html">Sign Up</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact Us</h4>
            <p>Email: info@expirytracker.com</p>
            <p>Phone: (555) 123-4567</p>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#"><i className="fab fa-facebook"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-linkedin"></i></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2023 ExpiryTracker. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default Landing