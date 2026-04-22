/* ===== SHARED HTML COMPONENTS ===== */

const NAVBAR_HTML = `
<nav id="navbar" class="navbar transparent" data-page="PAGE_ID">
  <div class="navbar-inner">
    <a href="index.html" class="navbar-logo">
      <img src="https://public.readdy.ai/ai/img_res/1e763a17-4fa6-4d0d-9ead-83edf73e1f64.png" alt="Paws for Peace Logo">
      <div class="navbar-brand">
        <div class="navbar-brand-name">Paws for Peace</div>
        <div class="navbar-brand-sub">Foundation</div>
      </div>
    </a>
    <div class="navbar-links">
      <a href="index.html" class="navbar-link" data-nav-link>Home</a>
      <a href="about.html" class="navbar-link" data-nav-link>About Us</a>
      <a href="donate.html" class="navbar-link" data-nav-link>Donate</a>
      <a href="events.html" class="navbar-link" data-nav-link>Events</a>
      <a href="volunteer.html" class="navbar-link" data-nav-link>Volunteer</a>
      <a href="contact.html" class="navbar-link" data-nav-link>Contact</a>
    </div>
    <div class="navbar-right">
      <a href="donate.html" class="btn-donate-nav"><i class="ri-heart-line"></i> Donate Now</a>
      <button class="navbar-hamburger" id="hamburger" aria-label="Menu">
        <i class="ri-menu-line text-xl"></i>
      </button>
    </div>
  </div>
  <div class="mobile-menu" id="mobile-menu">
    <div class="mobile-menu-inner">
      <a href="index.html" class="mobile-link" data-nav-link>Home</a>
      <a href="about.html" class="mobile-link" data-nav-link>About Us</a>
      <a href="donate.html" class="mobile-link" data-nav-link>Donate</a>
      <a href="events.html" class="mobile-link" data-nav-link>Events</a>
      <a href="volunteer.html" class="mobile-link" data-nav-link>Volunteer</a>
      <a href="contact.html" class="mobile-link" data-nav-link>Contact</a>
      <div class="mobile-donate-wrap">
        <a href="donate.html" class="mobile-donate"><i class="ri-heart-line"></i> Donate Now</a>
      </div>
    </div>
  </div>
</nav>
`;

const FOOTER_HTML = `
<footer class="footer">
  <div class="footer-inner">
    <div class="footer-grid">
      <div>
        <a href="index.html" class="footer-logo">
          <img src="https://public.readdy.ai/ai/img_res/1e763a17-4fa6-4d0d-9ead-83edf73e1f64.png" alt="Paws for Peace">
          <div>
            <div class="footer-brand-name">Paws for Peace</div>
            <div class="footer-brand-sub">Foundation</div>
          </div>
        </a>
        <p class="footer-about">Inspired by a dog who walked across America for peace alongside Venerable Monks, our foundation protects vulnerable animals worldwide through compassion and action.</p>
        <p class="footer-subscribe-label">Stay connected</p>
        <form id="footer-subscribe" class="footer-subscribe">
          <input type="email" name="email" placeholder="Your email address" required class="footer-email-input">
          <button type="submit" class="footer-subscribe-btn">Subscribe</button>
        </form>
        <p id="subscribe-msg" style="font-size:.75rem;margin-top:.5rem;"></p>
      </div>
      <div>
        <h4 class="footer-col-title">Explore</h4>
        <ul class="footer-links">
          <li><a href="index.html">Home</a></li>
          <li><a href="about.html">About Us</a></li>
          <li><a href="donate.html">Donate</a></li>
          <li><a href="events.html">Events</a></li>
          <li><a href="volunteer.html">Volunteer</a></li>
          <li><a href="contact.html">Contact Us</a></li>
        </ul>
      </div>
      <div>
        <h4 class="footer-col-title">Reach Us</h4>
        <ul class="footer-contact">
          <li><i class="ri-map-pin-line"></i><span>United States<br>(Walking Across America)</span></li>
          <li><i class="ri-mail-line"></i><a href="mailto:info@pawsforpeace.org">info@pawsforpeace.org</a></li>
          <li><i class="ri-phone-line"></i><span>+1 (800) PAWS-4-PEACE</span></li>
        </ul>
        <div class="footer-socials">
          <a href="#" aria-label="Facebook" class="footer-social"><i class="ri-facebook-circle-fill"></i></a>
          <a href="#" aria-label="Instagram" class="footer-social"><i class="ri-instagram-line"></i></a>
          <a href="#" aria-label="Twitter" class="footer-social"><i class="ri-twitter-x-line"></i></a>
          <a href="#" aria-label="YouTube" class="footer-social"><i class="ri-youtube-line"></i></a>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <p class="footer-copy">© 2026 Paws for Peace Foundation. All rights reserved. Registered 501(c)(3) Non-profit.</p>
      <div class="footer-legal">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Use</a>
      </div>
    </div>
  </div>
</footer>
`;

function injectLayout(pageId) {
  const navPlaceholder = document.getElementById('navbar-placeholder');
  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (navPlaceholder) {
    navPlaceholder.innerHTML = NAVBAR_HTML.replace('data-page="PAGE_ID"', `data-page="${pageId}"`);
  }
  if (footerPlaceholder) {
    footerPlaceholder.innerHTML = FOOTER_HTML;
  }
}
