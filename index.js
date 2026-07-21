document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Header Scroll Effect
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Mobile Menu Toggle
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('open');
    navMenu.classList.toggle('nav-active');
  });

  // Close mobile menu when clicking on links
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('open');
      navMenu.classList.remove('nav-active');
    });
  });

  // 3. Active Nav Link on Scroll & Intersection Observer for Fade-in
  const sections = document.querySelectorAll('section');
  const revealElements = document.querySelectorAll('.reveal');

  // Add initial class to reveal elements
  revealElements.forEach(el => el.classList.add('reveal'));

  const observerOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: '0px'
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Reveal only once
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));

  // Highlight active menu item
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= (sectionTop - 200)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active');
      }
    });
  });

  // 4. Services Tab Filtering
  const tabButtons = document.querySelectorAll('.tab-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active class from all buttons
      tabButtons.forEach(btn => btn.classList.remove('active'));
      // Add active class to clicked button
      button.classList.add('active');
      
      const tab = button.dataset.tab;
      
      serviceCards.forEach(card => {
        card.style.display = 'none';
        card.style.opacity = '0';
        card.style.transform = 'scale(0.9)';
        
        if (tab === 'all' || card.dataset.category === tab) {
          // Re-display with small delay for transition
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        }
      });
    });
  });

  // 5. Testimonials Slider
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('.nav-dot');
  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    testimonialCards.forEach(card => card.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    testimonialCards[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
  }

  function nextSlide() {
    let next = (currentSlide + 1) % testimonialCards.length;
    showSlide(next);
  }

  // Dot navigation click
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      clearInterval(slideInterval);
      showSlide(index);
      startSlideShow(); // restart interval
    });
  });

  function startSlideShow() {
    slideInterval = setInterval(nextSlide, 6000); // changes every 6s
  }

  startSlideShow();

  // 6. WhatsApp Booking Submission
  const bookingForm = document.getElementById('bookingForm');
  const serviceSelect = document.getElementById('service');
  
  // Set min date to today
  const dateInput = document.getElementById('date');
  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const service = serviceSelect.value;
    const rawDate = dateInput.value;
    const time = document.getElementById('time').value;
    const notes = document.getElementById('notes').value.trim();

    if (!name || !phone || !service || !rawDate || !time) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    // Format date from YYYY-MM-DD to DD/MM/YYYY
    const dateParts = rawDate.split('-');
    const formattedDate = `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`;

    // Construct the WhatsApp Message
    let text = `Olá Cibelle! Gostaria de agendar um horário:\n\n`;
    text += `👤 *Nome:* ${name}\n`;
    text += `📱 *WhatsApp:* ${phone}\n`;
    text += `✨ *Serviço:* ${service}\n`;
    text += `📅 *Data:* ${formattedDate}\n`;
    text += `⏰ *Horário:* ${time}\n`;
    
    if (notes) {
      text += `📝 *Observação:* ${notes}\n`;
    }
    
    text += `\n_Enviado pelo formulário do site._`;

    // WhatsApp phone link format (Romanosv3 Studio Contact)
    const cleanNumber = '5511974036983';
    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodedText}`;

    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
  });

  // Expose selectService to global scope so inline onclick handles work
  window.selectService = function(serviceName) {
    // Find matching option
    for (let i = 0; i < serviceSelect.options.length; i++) {
      const option = serviceSelect.options[i];
      if (option.value.startsWith(serviceName)) {
        serviceSelect.selectedIndex = i;
        break;
      }
    }
    
    // Smooth scroll to booking section
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
  };
});
