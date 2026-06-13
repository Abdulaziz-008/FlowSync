// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// CTA email form
const ctaBtn = document.querySelector('.cta-btn');
const ctaInput = document.querySelector('.cta-input');

if (ctaBtn && ctaInput) {
  ctaBtn.addEventListener('click', () => {
    const email = ctaInput.value.trim();
    if (!email || !email.includes('@')) {
      ctaInput.style.borderColor = '#f87171';
      ctaInput.placeholder = 'To\'g\'ri email kiriting';
      return;
    }
    ctaBtn.textContent = '✓ Yuborildi!';
    ctaBtn.style.background = '#10b981';
    ctaInput.value = '';
    setTimeout(() => {
      ctaBtn.textContent = 'Bepul boshlash →';
      ctaBtn.style.background = '';
    }, 3000);
  });

  ctaInput.addEventListener('input', () => {
    ctaInput.style.borderColor = '';
  });
}

// Sidebar active state
document.querySelectorAll('.sidebar-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
  });
});

// Nav scroll shadow
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (nav) {
    nav.style.boxShadow = window.scrollY > 10
      ? '0 2px 20px rgba(0,0,0,0.08)'
      : 'none';
  }
});

// Animate cards on scroll (Intersection Observer)
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.feature-card, .price-card, .testi-card').forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(20px)';
  card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
  observer.observe(card);
});
