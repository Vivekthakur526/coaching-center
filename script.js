/**
 * Malay Coaching Classes - Core Javascript
 * Interactivity, Canvas Background, Slider, Counters, Form Validation
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Dynamic Canvas Particle System
  // ==========================================
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  
  let particlesArray = [];
  let mouse = {
    x: null,
    y: null,
    radius: 120
  };

  // Adjust canvas size
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  window.addEventListener('resize', () => {
    resizeCanvas();
    initParticles();
  });
  
  // Track mouse coordinates
  window.addEventListener('mousemove', (event) => {
    mouse.x = event.x;
    mouse.y = event.y;
  });

  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Particle Blueprint
  class Particle {
    constructor(x, y, directionX, directionY, size, color) {
      this.x = x;
      this.y = y;
      this.directionX = directionX;
      this.directionY = directionY;
      this.size = size;
      this.color = color;
    }
    
    // Draw particle
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
      ctx.fillStyle = this.color;
      ctx.fill();
    }
    
    // Update particle position and keep within bounds
    update() {
      if (this.x > canvas.width || this.x < 0) {
        this.directionX = -this.directionX;
      }
      if (this.y > canvas.height || this.y < 0) {
        this.directionY = -this.directionY;
      }
      
      // Mouse collision / interaction
      let dx = mouse.x - this.x;
      let dy = mouse.y - this.y;
      let distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < mouse.radius + this.size) {
        if (mouse.x < this.x && this.x < canvas.width - this.size * 10) {
          this.x += 2;
        }
        if (mouse.x > this.x && this.x > this.size * 10) {
          this.x -= 2;
        }
        if (mouse.y < this.y && this.y < canvas.height - this.size * 10) {
          this.y += 2;
        }
        if (mouse.y > this.y && this.y > this.size * 10) {
          this.y -= 2;
        }
      }
      
      this.x += this.directionX;
      this.y += this.directionY;
      
      this.draw();
    }
  }

  // Populate particles array
  function initParticles() {
    particlesArray = [];
    // Responsive count
    let numberOfParticles = (canvas.width * canvas.height) / 14000;
    if (numberOfParticles > 90) numberOfParticles = 90;
    if (numberOfParticles < 30) numberOfParticles = 30;
    
    for (let i = 0; i < numberOfParticles; i++) {
      let size = (Math.random() * 2) + 1;
      let x = (Math.random() * ((canvas.width - size * 2) - (size * 2)) + size * 2);
      let y = (Math.random() * ((canvas.height - size * 2) - (size * 2)) + size * 2);
      // Speed vectors
      let directionX = (Math.random() * 0.4) - 0.2;
      let directionY = (Math.random() * 0.4) - 0.2;
      
      // Color ranges (gold vs navy translucent)
      let color = Math.random() > 0.5 ? 'rgba(212, 175, 55, 0.25)' : 'rgba(160, 170, 184, 0.15)';
      
      particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
  }

  // Draw connecting webs
  function connectWebs() {
    let opacityValue = 1;
    let maxDistance = 110;
    for (let a = 0; a < particlesArray.length; a++) {
      for (let b = a; b < particlesArray.length; b++) {
        let dx = particlesArray[a].x - particlesArray[b].x;
        let dy = particlesArray[a].y - particlesArray[b].y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < maxDistance) {
          opacityValue = 1 - (distance / maxDistance);
          ctx.strokeStyle = `rgba(212, 175, 55, ${opacityValue * 0.12})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
          ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
          ctx.stroke();
        }
      }
    }
  }

  // Animation loop
  let animationFrameId;
  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
    }
    connectWebs();
    animationFrameId = requestAnimationFrame(animateParticles);
  }

  // Start Background
  resizeCanvas();
  initParticles();
  animateParticles();

  // Performance preservation when tab is idle
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(animationFrameId);
    } else {
      animateParticles();
    }
  });


  // ==========================================
  // 2. Navigation & Sticky Navbar
  // ==========================================
  const header = document.getElementById('header');
  const navMenu = document.getElementById('nav-menu');
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    highlightActiveLink();
  });

  // Highlight Active Link based on Scroll Y
  const sections = document.querySelectorAll('section');
  function highlightActiveLink() {
    let current = '';
    const scrollPos = window.scrollY + 120;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  // Toggle Hamburger Navigation
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close Mobile Menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });


  // ==========================================
  // 3. Scroll Reveal Elements (IntersectionObserver)
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  
  const observerOptions = {
    root: null,
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Once revealed, no need to watch again
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => revealObserver.observe(el));


  // ==========================================
  // 4. Animated Stats Counter
  // ==========================================
  const statsSection = document.querySelector('.stats-section');
  const statNumbers = document.querySelectorAll('.stat-number');
  let statsTriggered = false;

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsTriggered) {
        statsTriggered = true;
        animateCounters();
      }
    });
  }, { threshold: 0.3 });

  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  function animateCounters() {
    statNumbers.forEach(counter => {
      const target = parseFloat(counter.getAttribute('data-target'));
      const decimals = parseInt(counter.getAttribute('data-decimals') || '0');
      const suffix = counter.getAttribute('data-suffix') || '';
      
      const duration = 2000; // 2 seconds animation duration
      const startTime = performance.now();
      
      function updateNumber(currentTime) {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        
        // Easing out quadratic
        const easeProgress = progress * (2 - progress);
        
        const currentValue = easeProgress * target;
        
        if (decimals > 0) {
          counter.textContent = currentValue.toFixed(decimals) + suffix;
        } else {
          // Plus sign check for student/year stats
          const displayVal = Math.floor(currentValue);
          if (target === 500 || target === 10) {
            counter.textContent = displayVal + '+' + suffix;
          } else {
            counter.textContent = displayVal + suffix;
          }
        }
        
        if (progress < 1) {
          requestAnimationFrame(updateNumber);
        } else {
          // Final print to guarantee exact targeted values
          if (decimals > 0) {
            counter.textContent = target.toFixed(decimals) + suffix;
          } else {
            if (target === 500 || target === 10) {
              counter.textContent = target + '+' + suffix;
            } else {
              counter.textContent = target + suffix;
            }
          }
        }
      }
      
      requestAnimationFrame(updateNumber);
    });
  }


  // ==========================================
  // 5. Reviews Slider Carousel (Touch / Auto)
  // ==========================================
  const track = document.getElementById('reviews-track');
  const slider = document.getElementById('reviews-slider');
  const dots = document.querySelectorAll('.slider-dot');
  
  let currentIndex = 0;
  let isDragging = false;
  let startX = 0;
  let currentTranslate = 0;
  let prevTranslate = 0;
  let animationID = 0;
  let autoSlideTimer;

  // Auto Scroll Timer
  function startAutoSlide() {
    autoSlideTimer = setInterval(() => {
      currentIndex = (currentIndex + 1) % dots.length;
      updateSliderPosition();
    }, 4500);
  }

  function stopAutoSlide() {
    clearInterval(autoSlideTimer);
  }

  // Dot navigations
  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      stopAutoSlide();
      currentIndex = parseInt(e.target.getAttribute('data-index'));
      updateSliderPosition();
      startAutoSlide();
    });
  });

  // Calculate slide displacement
  function updateSliderPosition() {
    const card = document.querySelector('.review-slide-card');
    const cardWidth = card.offsetWidth;
    const gap = 32; // match gap: 2rem in css
    
    // Shift position based on index width
    const translateAmount = -currentIndex * (cardWidth + gap);
    track.style.transform = `translateX(${translateAmount}px)`;
    
    // Sync Dots UI active states
    dots.forEach(dot => dot.classList.remove('active'));
    dots[currentIndex].classList.add('active');
    
    prevTranslate = translateAmount;
  }

  // Drag / Touch handlers for slider
  slider.addEventListener('mousedown', dragStart);
  slider.addEventListener('touchstart', dragStart, { passive: true });
  
  slider.addEventListener('mousemove', dragMove);
  slider.addEventListener('touchmove', dragMove, { passive: true });
  
  slider.addEventListener('mouseup', dragEnd);
  slider.addEventListener('touchend', dragEnd);
  slider.addEventListener('mouseleave', dragEnd);

  function dragStart(e) {
    stopAutoSlide();
    isDragging = true;
    startX = getPositionX(e);
    
    // Store current CSS translation matrix values
    const style = window.getComputedStyle(track);
    const matrix = new WebKitCSSMatrix(style.transform);
    prevTranslate = matrix.m41;
    
    animationID = requestAnimationFrame(dragAnimation);
    track.style.transition = 'none'; // disable transitions while dragging
  }

  function dragMove(e) {
    if (!isDragging) return;
    const currentX = getPositionX(e);
    currentTranslate = prevTranslate + (currentX - startX);
  }

  function dragEnd() {
    if (!isDragging) return;
    isDragging = false;
    cancelAnimationFrame(animationID);
    
    track.style.transition = 'transform 0.5s ease-out'; // restore transition
    
    // Determine slide change by translation displacement size
    const movedBy = currentTranslate - prevTranslate;
    const card = document.querySelector('.review-slide-card');
    const threshold = card.offsetWidth / 3;
    
    if (movedBy < -threshold && currentIndex < dots.length - 1) {
      currentIndex++;
    } else if (movedBy > threshold && currentIndex > 0) {
      currentIndex--;
    }
    
    updateSliderPosition();
    startAutoSlide();
  }

  function getPositionX(e) {
    return e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
  }

  function dragAnimation() {
    if (isDragging) {
      track.style.transform = `translateX(${currentTranslate}px)`;
      animationID = requestAnimationFrame(dragAnimation);
    }
  }

  // Initialize reviews track
  window.addEventListener('resize', updateSliderPosition);
  startAutoSlide();


  // ==========================================
  // 6. Form Validation & WhatsApp Integration
  // ==========================================
  const form = document.getElementById('enquiry-form');
  const toast = document.getElementById('toast-notification');
  const toastMsg = document.getElementById('toast-message');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Clear previous validations
    const inputs = form.querySelectorAll('.form-input');
    inputs.forEach(input => input.classList.remove('invalid'));

    let isValid = true;

    // 1. Student Name Check
    const studentName = document.getElementById('student-name');
    if (!studentName.value.trim()) {
      studentName.classList.add('invalid');
      isValid = false;
    }

    // 2. Parent Name Check
    const parentName = document.getElementById('parent-name');
    if (!parentName.value.trim()) {
      parentName.classList.add('invalid');
      isValid = false;
    }

    // 3. Class standard check
    const classStd = document.getElementById('class-standard');
    if (!classStd.value) {
      classStd.classList.add('invalid');
      isValid = false;
    }

    // 4. Subject check
    const subject = document.getElementById('subject-interest');
    if (!subject.value) {
      subject.classList.add('invalid');
      isValid = false;
    }

    // 5. Phone Number check
    const phone = document.getElementById('phone-number');
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone.value.trim())) {
      phone.classList.add('invalid');
      isValid = false;
    }

    // Dynamic field cleanup on user input
    inputs.forEach(input => {
      input.addEventListener('input', () => {
        if (input.value.trim() !== '') {
          input.classList.remove('invalid');
        }
      });
      if (input.tagName === 'SELECT') {
        input.addEventListener('change', () => {
          input.classList.remove('invalid');
        });
      }
    });

    if (!isValid) {
      // Focus on first invalid input
      const firstInvalid = form.querySelector('.form-input.invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Form validated -> Build Formatted WhatsApp Message
    const messageVal = document.getElementById('message').value.trim() || 'No additional message';
    
    const waText = `🎓 *New Enquiry - Malay Coaching Classes*

👤 *Student Name:* ${studentName.value.trim()}
👨‍👩‍👦 *Parent Name:* ${parentName.value.trim()}
📚 *Class/Standard:* ${classStd.value}
📖 *Subject:* ${subject.value}
📞 *Phone:* ${phone.value.trim()}
💬 *Message:* ${messageVal}

_Sent via Website Enquiry Form_`;

    // Construct URL API
    const waUrl = `https://wa.me/919993519304?text=${encodeURIComponent(waText)}`;

    // Display success notification overlay toast
    showToast('Enquiry validated! Redirecting you to WhatsApp...');

    // Wait and Redirect in new window
    setTimeout(() => {
      window.open(waUrl, '_blank');
      form.reset();
    }, 1800);
  });

  function showToast(msg) {
    toastMsg.textContent = msg;
    toast.classList.add('show');
    
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3500);
  }

});
