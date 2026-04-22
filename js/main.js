/* ===== NAVBAR ===== */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const isHome = navbar.dataset.page === 'home';

  function updateNav() {
    if (window.scrollY > 40 || !isHome) {
      navbar.classList.add('scrolled');
      navbar.classList.remove('transparent');
    } else {
      navbar.classList.add('transparent');
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', updateNav);
  updateNav();

  // Hamburger
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      const icon = hamburger.querySelector('i');
      if (mobileMenu.classList.contains('open')) {
        icon.className = 'ri-close-line text-xl';
      } else {
        icon.className = 'ri-menu-line text-xl';
      }
    });
  }

  // Active link
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-nav-link]').forEach(link => {
    const href = link.getAttribute('href');
    const linkPage = href.split('/').pop();
    if (linkPage === currentPath || (currentPath === '' && linkPage === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ===== ANIMATED COUNTER ===== */
function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.started) {
        entry.target.dataset.started = '1';
        const target = parseInt(entry.target.dataset.counter);
        const suffix = entry.target.dataset.suffix || '';
        const duration = 1800;
        const step = target / 60;
        let current = 0;
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            entry.target.textContent = target.toLocaleString() + suffix;
            clearInterval(timer);
          } else {
            entry.target.textContent = Math.floor(current).toLocaleString() + suffix;
          }
        }, duration / 60);
      }
    });
  }, { threshold: 0.3 });
  counters.forEach(el => observer.observe(el));
}

/* ===== TESTIMONIALS ===== */
const testimonials = [
  {
    quote: "Seeing that dog walk steadfastly beside the monks for thousands of miles — never giving up — was one of the most moving experiences of my life. The Paws for Peace Foundation captures that same spirit of boundless compassion. I give monthly because I know every dollar reaches the animals that need it most.",
    author: "Sarah M.", role: "Monthly Donor, California",
    avatar: "https://readdy.ai/api/search-image?query=Warm%20portrait%20of%20a%20smiling%20middle-aged%20woman%20with%20kind%20eyes%2C%20natural%20light%2C%20soft%20focus%20background%2C%20genuine%20expression&width=80&height=80&seq=testimonial001&orientation=squarish"
  },
  {
    quote: "I volunteered at one of the peace walk fundraisers and it changed my perspective on animal welfare forever. The community around this foundation is incredibly warm and driven by genuine love. Highly recommend getting involved — you leave feeling like you truly made a difference.",
    author: "James R.", role: "Volunteer, New York",
    avatar: "https://readdy.ai/api/search-image?query=Warm%20portrait%20of%20a%20smiling%20young%20man%20with%20glasses%2C%20natural%20light%2C%20friendly%20expression%2C%20casual%20attire%2C%20soft%20background&width=80&height=80&seq=testimonial002&orientation=squarish"
  },
  {
    quote: "As a Buddhist practitioner, the connection between this foundation and the peace walk movement resonates deeply with me. They practice what they preach — every rescued animal is treated with dignity. Their transparency about how funds are used is exemplary. This is giving with meaning.",
    author: "Mei L.", role: "Supporter, Hawaii",
    avatar: "https://readdy.ai/api/search-image?query=Warm%20portrait%20of%20a%20smiling%20Asian%20woman%20in%20her%2040s%2C%20serene%20expression%2C%20natural%20outdoor%20light%2C%20soft%20background&width=80&height=80&seq=testimonial003&orientation=squarish"
  }
];

function initTestimonials() {
  const wrap = document.getElementById('testimonial-wrap');
  if (!wrap) return;
  let current = 0;
  function render(i) {
    const t = testimonials[i];
    wrap.innerHTML = `
      <div class="testimonial-card">
        <div>
          <div class="testimonial-stars">${'<i class="ri-star-fill"></i>'.repeat(5)}</div>
          <blockquote class="testimonial-quote">"${t.quote}"</blockquote>
        </div>
        <div class="testimonial-footer">
          <div class="testimonial-author">
            <div class="testimonial-avatar"><img src="${t.avatar}" alt="${t.author}"></div>
            <div>
              <div class="testimonial-name">${t.author}</div>
              <div class="testimonial-role">${t.role}</div>
            </div>
          </div>
          <div class="testimonial-nav">
            <button class="btn-prev" id="t-prev"><i class="ri-arrow-left-line"></i></button>
            <button class="btn-next" id="t-next"><i class="ri-arrow-right-line"></i></button>
          </div>
        </div>
      </div>
    `;
    document.querySelectorAll('.testimonial-dot').forEach((d, idx) => {
      d.classList.toggle('active', idx === i);
    });
    document.getElementById('t-prev').onclick = () => { current = (current - 1 + testimonials.length) % testimonials.length; render(current); };
    document.getElementById('t-next').onclick = () => { current = (current + 1) % testimonials.length; render(current); };
  }
  document.querySelectorAll('.testimonial-dot').forEach((d, idx) => {
    d.onclick = () => { current = idx; render(current); };
  });
  render(current);
}

/* ===== FOOTER SUBSCRIBE ===== */
function initFooterSubscribe() {
  const form = document.getElementById('footer-subscribe');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = form.querySelector('[name="email"]').value;
    const msgEl = document.getElementById('subscribe-msg');
    if (!email) return;
    try {
      const body = new URLSearchParams({ email });
      const res = await fetch('https://readdy.ai/api/form/d7jrd42ue8m12f68gesg', {
        method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString()
      });
      if (res.ok) {
        msgEl.textContent = 'Thank you for subscribing!';
        msgEl.style.color = '#fbbf24';
        form.querySelector('[name="email"]').value = '';
      } else { msgEl.textContent = 'Something went wrong. Please try again.'; msgEl.style.color = '#f87171'; }
    } catch { msgEl.textContent = 'Something went wrong. Please try again.'; msgEl.style.color = '#f87171'; }
  });
}

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initCounters();
  initTestimonials();
  initFooterSubscribe();
});
