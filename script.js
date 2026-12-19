// JavaScript for premium biryani restaurant website
document.addEventListener('DOMContentLoaded', function() {
  // Mobile navigation toggle
  const burger = document.querySelector('.burger');
  const navLinks = document.querySelector('.nav-links');

  if (burger && navLinks) {
    burger.addEventListener('click', function() {
      navLinks.classList.toggle('open');
      burger.classList.toggle('active');
    });

    // Close mobile nav when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        burger.classList.remove('active');
      });
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Sticky navigation background change on scroll
  const navbar = document.querySelector('.navbar');

  if (navbar) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // Enhanced form submission with validation
  const contactForm = document.querySelector('.contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const name = this.querySelector('input[placeholder="Your Name"]');
      const email = this.querySelector('input[placeholder="Your Email"]');
      const phone = this.querySelector('input[placeholder="Phone Number"]');
      const note = this.querySelector('textarea');

      // Enhanced validation with detailed feedback
      let isValid = true;
      const fields = { name, email, phone };

      for (const [key, field] of Object.entries(fields)) {
        if (!field.value) {
          field.style.borderColor = '#FF6B6B';
          field.style.boxShadow = '0 0 5px rgba(255, 107, 107, 0.4)';
          isValid = false;
        } else {
          field.style.borderColor = '';
          field.style.boxShadow = '';
        }
      }

      // Email format check
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (email.value && !emailPattern.test(email.value)) {
        alert('Please enter a valid email address');
        isValid = false;
      }

      // Phone format check (basic Indian format)
      const phonePattern = /^[\+]?[\d\s\-\(\)]{10,15}$/;
      if (phone.value && !phonePattern.test(phone.value)) {
        alert('Please enter a valid phone number');
        isValid = false;
      }

      if (!isValid) {
        alert('Please fill in all required fields correctly');
        return;
      }

      // Show success message with premium styling
      const successMsg = `Thank you ${name.value}! Your order note has been received. We'll contact you at ${phone.value} shortly.`;
      alert(successMsg);
      this.reset();
    });

    // Real-time validation feedback
    contactForm.querySelectorAll('input, textarea').forEach(field => {
      field.addEventListener('blur', function() {
        if (this.value) {
          this.style.borderColor = '';
          this.style.boxShadow = '';
        }
      });
    });
  }

  // Popular items enhanced hover effect
  document.querySelectorAll('.menu-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-6px) scale(1.02)';
      this.style.boxShadow = '0 20px 40px rgba(139, 69, 19, 0.15)';
    });

    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
      this.style.boxShadow = '0 8px 24px rgba(139, 69, 19, 0.1)';
    });
  });

  // Counter animation using smoothAnimateCounter with cubic-bezier ease-out
  // Inspired by dwell.au premium timing: 1500ms duration, easeOut progression
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const container = entry.target;
        const counters = container.querySelectorAll('.counter-item .number');
        counters.forEach(counter => {
          const target = parseInt(counter.getAttribute('data-target')) || 10;
          smoothAnimateCounter(counter, target);
        });
        counterObserver.unobserve(container);
      }
    });
  }, { threshold: 0.5 });

  // Observe about section counters
  const aboutSection = document.querySelector('#about');
  if (aboutSection) {
    counterObserver.observe(aboutSection);
  }

  // Scroll reveal animations with cubic-bezier easing
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        entry.target.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
      }
    });
  }, { threshold: 0.1 });

  // Observe all animate-on-scroll elements
  document.querySelectorAll('.value-card, .menu-card, .specials-item, .location-feature').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s var(--transition-base), transform 0.6s var(--transition-base)';
    revealObserver.observe(el);
  });

  // Initialize smooth counters on scroll
  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const container = entry.target;
        const counters = container.querySelectorAll('.counter-item .number');
        counters.forEach(counter => {
          const target = parseInt(counter.getAttribute('data-target')) || 10;
          smoothAnimateCounter(counter, target);
        });
        scrollObserver.unobserve(container);
      }
    });
  }, { threshold: 0.5 });

  const aboutCounters = document.querySelector('.about-counters');
  if (aboutCounters) {
    scrollObserver.observe(aboutCounters);
  }
});