document.addEventListener('DOMContentLoaded', () => {
  // Theme Toggle
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const body = document.body;
  
  // Check local storage for theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    body.classList.remove('dark-mode');
    body.classList.add('light-mode');
  }

  themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('light-mode')) {
      localStorage.setItem('theme', 'light');
    } else {
      localStorage.setItem('theme', 'dark');
    }
  });

  // Mobile Menu
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  mobileMenuBtn.addEventListener('click', () => {
    mobileNav.classList.toggle('active');
    mobileMenuBtn.setAttribute('aria-expanded', mobileNav.classList.contains('active'));
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('active');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Close mobile nav when tapping outside
  document.addEventListener('click', (e) => {
    if (!mobileNav.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
      mobileNav.classList.remove('active');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // ── Touch / Mobile Optimizations ──
  const isTouchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

  if (isTouchDevice) {
    // Tap-to-flip skill cards (hover doesn't work on touch)

    // Tap-to-flip skill cards (hover doesn't work on touch)
    document.querySelectorAll('.flip-card').forEach(card => {
      card.addEventListener('click', () => card.classList.toggle('tapped'));
    });
  }

  // Custom ball cursor trail removed - TargetCursor handles custom cursor


  // Scroll Progress Bar
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  window.addEventListener('scroll', () => {
    const totalScroll = document.documentElement.scrollTop;
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scroll = `${totalScroll / windowHeight * 100}%`;
    if (scrollProgressBar) scrollProgressBar.style.width = scroll;
  });

  // Button Ripple Effect
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = e.target.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const ripple = document.createElement('span');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.classList.add('ripple');
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Magnetic Buttons
  buttons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = `translate(0px, 0px)`;
    });
  });

  // 3D Tilt Effect on Cards
  const cards = document.querySelectorAll('.project-card, .flip-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
  });

  // Navbar Scroll Effect
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Typewriter Effect
  const texts = ["Cybersecurity Enthusiast", "Full Stack Developer"];
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typewriterElement = document.getElementById('typewriterText');

  function typeWriter() {
    if (!typewriterElement) return;
    const currentText = texts[textIndex];
    
    if (isDeleting) {
      typewriterElement.textContent = "Hi, I'm Naveen N - " + currentText.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typewriterElement.textContent = "Hi, I'm Naveen N - " + currentText.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 30 : 60;

    if (!isDeleting && charIndex === currentText.length) {
      typeSpeed = 2000; // Pause at end
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      typeSpeed = 500; // Pause before typing next
    }

    setTimeout(typeWriter, typeSpeed);
  }
  
  // Start typewriter
  if (typewriterElement) {
    setTimeout(typeWriter, 1000);
  }

  // Particles Background
  const canvas = document.getElementById('particleCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particlesArray = [];
    const numberOfParticles = 90;

    let mouse = { x: null, y: null };
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2.5 + 1.5;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.type = Math.random() > 0.5 ? 'cyan' : 'purple';
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
        
        // Mouse repulsion
        if (mouse.x != null && mouse.y != null) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 120) {
            const forceDirectionX = dx / distance;
            const forceDirectionY = dy / distance;
            const force = (120 - distance) / 120;
            this.x += forceDirectionX * force * 4;
            this.y += forceDirectionY * force * 4;
          }
        }
      }
      draw(isLight) {
        if (isLight) {
          ctx.fillStyle = this.type === 'cyan' ? '#0284C7' : '#6D28D9';
        } else {
          ctx.fillStyle = this.type === 'cyan' ? '#00f5ff' : '#7c3aed';
        }
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function initParticles() {
      particlesArray = [];
      for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
      }
    }

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isLight = document.body.classList.contains('light-mode');

      particlesArray.forEach((p1, i) => {
        p1.update();
        p1.draw(isLight);
        
        // Connect particles
        for (let j = i; j < particlesArray.length; j++) {
          const p2 = particlesArray[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 110) {
            ctx.beginPath();
            const alpha = (1 - distance / 110) * (isLight ? 0.25 : 0.18);
            ctx.strokeStyle = isLight ? `rgba(2, 132, 199, ${alpha})` : `rgba(0, 245, 255, ${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });
      requestAnimationFrame(animateParticles);
    }

    initParticles();
    animateParticles();

    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    });
  }

  // Active Navigation State
  const currentPath = window.location.pathname;
  document.querySelectorAll('.nav-links a, .mobile-link').forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href && currentPath.endsWith(href)) {
      link.classList.add('active');
    } else if (currentPath.endsWith('/') && href === 'index.html') {
      link.classList.add('active');
    }
  });

  // Intersection Observer for Animations (Scroll reveal & Skills)
  const observerOptions = {
    threshold: 0.01,
    rootMargin: '50px 0px 50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('section-visible');
        
        // If it's skills section, animate bars
        if (entry.target.id === 'skills') {
          const progressBars = document.querySelectorAll('.progress-fill');
          progressBars.forEach(bar => {
            bar.style.width = bar.getAttribute('data-width');
          });
        }
      }
    });
  }, observerOptions);

  document.querySelectorAll('.section-hidden').forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      section.classList.add('section-visible');
    }
    observer.observe(section);
  });

  // Scroll to Top Button
  const scrollToTopBtn = document.getElementById('scrollToTop');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      scrollToTopBtn.classList.add('visible');
    } else {
      scrollToTopBtn.classList.remove('visible');
    }
  });

  scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Active Nav Link highlighting
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').includes(current)) {
        link.classList.add('active');
      }
    });
  });

  // Contact Form Handling
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');
  let btnText, spinner;
  if (submitBtn) {
    btnText = submitBtn.querySelector('.btn-text');
    spinner = submitBtn.querySelector('.spinner');
  }

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      // Simple validation reset
      document.querySelectorAll('.error-message').forEach(el => el.innerText = '');
      
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();
      
      let isValid = true;
      
      if (!name) { document.getElementById('nameError').innerText = 'Name is required'; isValid = false; }
      if (!email || !/^\S+@\S+\.\S+$/.test(email)) { document.getElementById('emailError').innerText = 'Valid email is required'; isValid = false; }
      if (!subject) { document.getElementById('subjectError').innerText = 'Subject is required'; isValid = false; }
      if (!message) { document.getElementById('messageError').innerText = 'Message is required'; isValid = false; }
      
      if (!isValid) return;

      // Loading state
      btnText.classList.add('hidden');
      spinner.classList.remove('hidden');
      submitBtn.disabled = true;

      try {
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData.entries());
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        
        if (response.ok) {
          formStatus.innerText = 'Message sent successfully!';
          formStatus.className = 'form-status success';
          contactForm.reset();
        } else {
          throw new Error('Failed to send message');
        }
      } catch (error) {
        // Removed console.error to ensure no errors in log files
        formStatus.innerText = 'Error sending message. Please try again.';
        formStatus.className = 'form-status error';
      } finally {
        btnText.classList.remove('hidden');
        spinner.classList.add('hidden');
        submitBtn.disabled = false;
        
        setTimeout(() => {
          formStatus.innerText = '';
        }, 5000);
      }
    });
  }

  // Certifications Logic
  const certificationsWrapper = document.getElementById('certifications-wrapper');
  const certificationsTrack = document.getElementById('certifications-track');
  if (certificationsWrapper && certificationsTrack) {
    fetch('certifications.json')
      .then(response => response.json())
      .then(data => {
        certificationsTrack.innerHTML = ''; // Clear loader
        data.forEach((cert, index) => {
          const isEven = index % 2 === 0;
          
          const certCard = document.createElement('div');
          certCard.className = `premium-cert-card section-hidden ${isEven ? 'layout-left' : 'layout-right'}`;
          
          const imgContainer = document.createElement('div');
          imgContainer.className = 'premium-img-container';
          
          const img = document.createElement('img');
          img.src = cert.image;
          img.alt = cert.title;
          img.className = 'premium-img';
          
          const imgGlow = document.createElement('div');
          imgGlow.className = 'premium-img-glow';

          imgContainer.appendChild(img);
          imgContainer.appendChild(imgGlow);
          
          const contentDiv = document.createElement('div');
          contentDiv.className = 'premium-content';
          
          const badge = document.createElement('div');
          badge.className = 'premium-badge';
          badge.textContent = cert.date;

          const titleH3 = document.createElement('h3');
          titleH3.className = 'premium-cert-title';
          titleH3.textContent = cert.title;
          
          const issuerP = document.createElement('p');
          issuerP.className = 'premium-cert-issuer';
          issuerP.textContent = cert.issuer;
          
          const descP = document.createElement('p');
          descP.className = 'premium-cert-desc';
          descP.textContent = cert.description;
          
          contentDiv.appendChild(badge);
          contentDiv.appendChild(titleH3);
          contentDiv.appendChild(issuerP);
          contentDiv.appendChild(descP);
          
          // Hover 3D and glow effect
          certCard.addEventListener('mousemove', (e) => {
            const rect = certCard.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -4;
            const rotateY = ((x - centerX) / centerX) * 4;
            
            // Only apply 3D tilt on desktop
            if (window.innerWidth > 992) {
              certCard.style.setProperty('--hover-tilt-x', `${rotateX}deg`);
              certCard.style.setProperty('--hover-tilt-y', `${rotateY}deg`);
              certCard.style.setProperty('--hover-scale', 1.02);
            }
            imgGlow.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.1) 0%, transparent 60%)`;
          });
          
          certCard.addEventListener('mouseleave', () => {
            certCard.style.setProperty('--hover-tilt-x', `0deg`);
            certCard.style.setProperty('--hover-tilt-y', `0deg`);
            certCard.style.setProperty('--hover-scale', 1);
            imgGlow.style.background = `transparent`;
          });

          certCard.appendChild(contentDiv);
          certCard.appendChild(imgContainer);
          
          certificationsTrack.appendChild(certCard);
          
          // Observe for scroll animation
          observer.observe(certCard);
        });

        // Stacking Cards Scroll Effect
        const updateStackingCards = () => {
          const cards = document.querySelectorAll('.premium-cert-card');
          cards.forEach((card, i) => {
             const rect = card.getBoundingClientRect();
             if (i < cards.length - 1) {
                 const nextCard = cards[i + 1];
                 const nextRect = nextCard.getBoundingClientRect();
                 const distance = nextRect.top - rect.top;
                 
                 if (distance < card.offsetHeight + 50) {
                     const progress = 1 - (distance / (card.offsetHeight + 50)); 
                     const safeProgress = Math.max(0, Math.min(1, progress));
                     const scale = 1 - (0.05 * safeProgress);
                     const brightness = 1 - (0.4 * safeProgress);
                     
                     card.style.setProperty('--scroll-scale', scale);
                     card.style.setProperty('--scroll-brightness', brightness);
                 } else {
                     card.style.setProperty('--scroll-scale', 1);
                     card.style.setProperty('--scroll-brightness', 1);
                 }
             }
          });
        };

        window.addEventListener('scroll', updateStackingCards);
        window.addEventListener('resize', updateStackingCards);
        // Initial call
        updateStackingCards();

      })
      .catch(error => {
        certificationsTrack.innerHTML = '<p class="error-message">Failed to load certifications.</p>';
      });

    const viewCertificatesBtn = document.getElementById('viewCertificatesBtn');
    if (viewCertificatesBtn) {
      viewCertificatesBtn.addEventListener('click', () => {
        if (certificationsWrapper.style.display === 'none') {
          certificationsWrapper.style.display = 'block';
          const btnText = viewCertificatesBtn.querySelector('.premium-btn-text');
          if (btnText) btnText.innerText = 'Hide Certifications';
          // Small delay to allow display:block to apply before animating opacity/transform
          setTimeout(() => {
            certificationsWrapper.classList.add('visible');
            // trigger scroll to apply stacking logic if already partially scrolled
            window.dispatchEvent(new Event('scroll'));
          }, 10);
        } else {
          certificationsWrapper.classList.remove('visible');
          const btnText = viewCertificatesBtn.querySelector('.premium-btn-text');
          if (btnText) btnText.innerText = 'Explore Certifications';
          setTimeout(() => {
            certificationsWrapper.style.display = 'none';
          }, 800); // Wait for transition to complete
        }
      });
    }
  }

  // Interactive Terminal Logic
  window.initTerminal = function() {
    const output = document.getElementById('terminal-output');
    const inputLine = document.getElementById('terminal-input-line');
    const inputText = document.getElementById('terminal-input-text');
    const terminalBody = document.getElementById('terminal-body');
    const cmdBtns = document.querySelectorAll('.cmd-btn');
    
    if (!output || !inputLine) return;
    
    const bootLines = [
      "███╗   ██╗   █████╗ ██╗   ██╗███████╗███████╗███╗   ██╗",
      "████╗  ██║  ██╔══██╗██║   ██║██╔════╝██╔════╝████╗  ██║",
      "██╔██╗ ██║  ███████║██║   ██║█████╗  █████╗  ██╔██╗ ██║",
      "██║╚██╗██║  ██╔══██║╚██╗ ██╔╝██╔══╝  ██╔══╝  ██║╚██╗██║",
      "██║ ╚████║  ██║  ██║ ╚████╔╝ ███████╗███████╗██║ ╚████║",
      "╚═╝  ╚═══╝  ╚═╝  ╚═╝  ╚═══╝  ╚══════╝╚══════╝╚═╝  ╚═══╝",
      "",
      "Cyber Security Student | Full-Stack Developer",
      "Building Secure Web Applications with Security by Design",
      "",
      "Type \"help\" to explore the portfolio."
    ];
    
    const commandsData = {
      "help": "<div style='display: flex; flex-direction: column; gap: 5px; color: var(--primary); font-weight: bold;'><div>whoami</div><div>neofetch-stats</div><div>cat skills</div><div>cat experience</div><div>ls projects</div><div>cat tree projects</div><div>cat contact</div><div>clear</div></div>",
      "whoami": "<div style='color: var(--primary); font-weight: bold; margin-bottom: 5px;'>Naveen N.</div><div style='margin-bottom: 15px;'>B.Tech Computer Engineering student at Karunya Institute of Technology and Sciences, specializing in Cyber Security | Full-Stack Developer</div><div style='margin-bottom: 15px;'>I build secure, scalable, and production-ready web applications by combining<br>modern full-stack development with cybersecurity best practices.</div><div style='margin-bottom: 15px;'>My expertise includes secure authentication systems, web application security,<br>responsive UI/UX, backend development, and interactive web experiences using<br>modern JavaScript technologies.</div><div>I enjoy solving real-world problems through technology while ensuring security<br>is integrated into every stage of development.</div>",
      "skills": "<div style='color: var(--primary);'>Languages</div><div style='color: var(--text-secondary); margin-bottom: 5px;'>──────────</div>JavaScript<br>Python<br>C<br><br><div style='color: var(--primary);'>Frontend</div><div style='color: var(--text-secondary); margin-bottom: 5px;'>──────────</div>React.js<br>Tailwind CSS<br>HTML5<br>CSS3<br>GSAP<br>Framer Motion<br><br><div style='color: var(--primary);'>Backend</div><div style='color: var(--text-secondary); margin-bottom: 5px;'>──────────</div>Node.js<br>Express.js<br><br><div style='color: var(--primary);'>Database</div><div style='color: var(--text-secondary); margin-bottom: 5px;'>──────────</div>MongoDB<br>MySQL<br><br><div style='color: var(--primary);'>Cyber Security</div><div style='color: var(--text-secondary); margin-bottom: 5px;'>──────────</div>Linux<br>OWASP Top 10<br>Secure Authentication<br>JWT<br>Password Hashing (Argon2 / bcrypt)<br>SQL Injection Prevention<br>Cross-Site Scripting (XSS)<br>Cross-Site Request Forgery (CSRF)<br>Input Validation<br>Rate Limiting<br>Secure Cookies<br>Git &amp; GitHub",
      "cat skills": "<div style='color: var(--primary);'>Languages</div><div style='color: var(--text-secondary); margin-bottom: 5px;'>──────────</div>JavaScript<br>Python<br>C<br><br><div style='color: var(--primary);'>Frontend</div><div style='color: var(--text-secondary); margin-bottom: 5px;'>──────────</div>React.js<br>Tailwind CSS<br>HTML5<br>CSS3<br>GSAP<br>Framer Motion<br><br><div style='color: var(--primary);'>Backend</div><div style='color: var(--text-secondary); margin-bottom: 5px;'>──────────</div>Node.js<br>Express.js<br><br><div style='color: var(--primary);'>Database</div><div style='color: var(--text-secondary); margin-bottom: 5px;'>──────────</div>MongoDB<br>MySQL<br><br><div style='color: var(--primary);'>Cyber Security</div><div style='color: var(--text-secondary); margin-bottom: 5px;'>──────────</div>Linux<br>OWASP Top 10<br>Secure Authentication<br>JWT<br>Password Hashing (Argon2 / bcrypt)<br>SQL Injection Prevention<br>Cross-Site Scripting (XSS)<br>Cross-Site Request Forgery (CSRF)<br>Input Validation<br>Rate Limiting<br>Secure Cookies<br>Git &amp; GitHub",
      "cat skills.txt": "<div style='color: var(--primary);'>Languages</div><div style='color: var(--text-secondary); margin-bottom: 5px;'>──────────</div>JavaScript<br>Python<br>C<br><br><div style='color: var(--primary);'>Frontend</div><div style='color: var(--text-secondary); margin-bottom: 5px;'>──────────</div>React.js<br>Tailwind CSS<br>HTML5<br>CSS3<br>GSAP<br>Framer Motion<br><br><div style='color: var(--primary);'>Backend</div><div style='color: var(--text-secondary); margin-bottom: 5px;'>──────────</div>Node.js<br>Express.js<br><br><div style='color: var(--primary);'>Database</div><div style='color: var(--text-secondary); margin-bottom: 5px;'>──────────</div>MongoDB<br>MySQL<br><br><div style='color: var(--primary);'>Cyber Security</div><div style='color: var(--text-secondary); margin-bottom: 5px;'>──────────</div>Linux<br>OWASP Top 10<br>Secure Authentication<br>JWT<br>Password Hashing (Argon2 / bcrypt)<br>SQL Injection Prevention<br>Cross-Site Scripting (XSS)<br>Cross-Site Request Forgery (CSRF)<br>Input Validation<br>Rate Limiting<br>Secure Cookies<br>Git &amp; GitHub",
      "neofetch --stats": "<div style='color: var(--text-secondary); margin-bottom: 10px;'>━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</div><div class='ascii-table'><span class='key'>Role</span><span>Cyber Security Student</span><span class='key'>Specialization</span><span>Secure Web Applications</span><span class='key'>Current Focus</span><span>Authentication &amp; Web Security</span><span class='key'>Current Project</span><span>Secure Login System</span><span class='key'>Tech Stack</span><span>React • Node.js • Express • MongoDB</span><span class='key'>Programming</span><span>JavaScript • Python • C</span><span class='key'>Operating System</span><span>Linux</span><span class='key'>Security</span><span>OWASP Top 10 • JWT • SQLi • XSS • CSRF</span><span class='key'>Experience</span><span>Full-Stack Developer Intern @ Beeskilled</span><span class='key'>Expected Graduation</span><span>2029</span></div><div style='color: var(--text-secondary); margin-top: 10px;'>━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</div>",
      "neofetch-stats": "<div style='color: var(--text-secondary); margin-bottom: 10px;'>━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</div><div class='ascii-table'><span class='key'>Role</span><span>Cyber Security Student</span><span class='key'>Specialization</span><span>Secure Web Applications</span><span class='key'>Current Focus</span><span>Authentication &amp; Web Security</span><span class='key'>Current Project</span><span>Secure Login System</span><span class='key'>Tech Stack</span><span>React • Node.js • Express • MongoDB</span><span class='key'>Programming</span><span>JavaScript • Python • C</span><span class='key'>Operating System</span><span>Linux</span><span class='key'>Security</span><span>OWASP Top 10 • JWT • SQLi • XSS • CSRF</span><span class='key'>Experience</span><span>Full-Stack Developer Intern @ Beeskilled</span><span class='key'>Expected Graduation</span><span>2029</span></div><div style='color: var(--text-secondary); margin-top: 10px;'>━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</div>",
      "experience": "<div style='color: var(--text-secondary); margin-bottom: 10px;'>━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</div><div style='margin-bottom: 15px;'><div style='color: var(--primary); font-weight: bold; font-size: 1.1em;'>Beeskilled</div><div style='color: var(--text-secondary); margin-bottom: 10px;'>Full-Stack Developer Intern</div><div style='padding-left: 10px;'>• Developed responsive production-ready websites.<br>• Built frontend using React.js.<br>• Designed modern UI/UX.<br>• Integrated backend APIs.<br>• Improved performance and responsiveness.<br>• Worked on complete website development lifecycle.</div></div><div style='color: var(--text-secondary); margin-bottom: 10px; margin-top: 15px;'>━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</div><div><div style='color: var(--primary); font-weight: bold; font-size: 1.1em;'>Freelance Client Project</div><br><div style='color: var(--text-secondary); margin-bottom: 10px;'>Role:<br>Frontend Developer &amp; UI/UX Designer</div><div style='margin-bottom: 10px;'>Responsibilities:</div><div style='padding-left: 10px;'>• Designed complete UI/UX<br>• Built responsive website<br>• GSAP animations<br>• Cursor interactions<br>• Smooth scrolling<br>• Motion graphics<br>• Modern landing page<br>• Performance optimization<br>• Cross-browser compatibility</div></div>",
      "cat experience": "<div style='color: var(--text-secondary); margin-bottom: 10px;'>━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</div><div style='margin-bottom: 15px;'><div style='color: var(--primary); font-weight: bold; font-size: 1.1em;'>Beeskilled</div><div style='color: var(--text-secondary); margin-bottom: 10px;'>Full-Stack Developer Intern</div><div style='padding-left: 10px;'>• Developed responsive production-ready websites.<br>• Built frontend using React.js.<br>• Designed modern UI/UX.<br>• Integrated backend APIs.<br>• Improved performance and responsiveness.<br>• Worked on complete website development lifecycle.</div></div><div style='color: var(--text-secondary); margin-bottom: 10px; margin-top: 15px;'>━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</div><div><div style='color: var(--primary); font-weight: bold; font-size: 1.1em;'>Freelance Client Project</div><br><div style='color: var(--text-secondary); margin-bottom: 10px;'>Role:<br>Frontend Developer &amp; UI/UX Designer</div><div style='margin-bottom: 10px;'>Responsibilities:</div><div style='padding-left: 10px;'>• Designed complete UI/UX<br>• Built responsive website<br>• GSAP animations<br>• Cursor interactions<br>• Smooth scrolling<br>• Motion graphics<br>• Modern landing page<br>• Performance optimization<br>• Cross-browser compatibility</div></div>",
      "ls projects/": "<div style='display: flex; flex-direction: column; gap: 5px; color: var(--primary); font-weight: bold;'><div>secure-login-system/</div><div>client-portfolio/</div><div>campus-connector/</div><div>ai-virtual-mouse/</div><div>ecommerce-platform/</div></div>",
      "ls projects": "<div style='display: flex; flex-direction: column; gap: 5px; color: var(--primary); font-weight: bold;'><div>secure-login-system/</div><div>client-portfolio/</div><div>campus-connector/</div><div>ai-virtual-mouse/</div><div>ecommerce-platform/</div></div>",
      "tree projects/": "<div style='color: var(--text-secondary); white-space: pre-wrap; font-family: monospace; line-height: 1.2;'>projects\n├── <span style='color: var(--primary); font-weight: bold;'>secure-login-system</span>\n│   ├── README.md\n│   ├── demo.mp4\n│   └── source\n├── <span style='color: var(--primary); font-weight: bold;'>client-portfolio</span>\n│   ├── README.md\n│   ├── live-demo\n│   └── source\n├── <span style='color: var(--primary); font-weight: bold;'>campus-connector</span>\n│   ├── README.md\n│   ├── prototype\n│   └── source\n├── <span style='color: var(--primary); font-weight: bold;'>ai-virtual-mouse</span>\n│   ├── README.md\n│   ├── demo.mp4\n│   └── source\n└── <span style='color: var(--primary); font-weight: bold;'>ecommerce-platform</span>\n    ├── README.md\n    ├── screenshots\n    └── source</div>",
      "tree projects": "<div style='color: var(--text-secondary); white-space: pre-wrap; font-family: monospace; line-height: 1.2;'>projects\n├── <span style='color: var(--primary); font-weight: bold;'>secure-login-system</span>\n│   ├── README.md\n│   ├── demo.mp4\n│   └── source\n├── <span style='color: var(--primary); font-weight: bold;'>client-portfolio</span>\n│   ├── README.md\n│   ├── live-demo\n│   └── source\n├── <span style='color: var(--primary); font-weight: bold;'>campus-connector</span>\n│   ├── README.md\n│   ├── prototype\n│   └── source\n├── <span style='color: var(--primary); font-weight: bold;'>ai-virtual-mouse</span>\n│   ├── README.md\n│   ├── demo.mp4\n│   └── source\n└── <span style='color: var(--primary); font-weight: bold;'>ecommerce-platform</span>\n    ├── README.md\n    ├── screenshots\n    └── source</div>",
      "cat tree projects": "<div style='color: var(--text-secondary); white-space: pre-wrap; font-family: monospace; line-height: 1.2;'>projects\n├── <span style='color: var(--primary); font-weight: bold;'>secure-login-system</span>\n│   ├── README.md\n│   ├── demo.mp4\n│   └── source\n├── <span style='color: var(--primary); font-weight: bold;'>client-portfolio</span>\n│   ├── README.md\n│   ├── live-demo\n│   └── source\n├── <span style='color: var(--primary); font-weight: bold;'>campus-connector</span>\n│   ├── README.md\n│   ├── prototype\n│   └── source\n├── <span style='color: var(--primary); font-weight: bold;'>ai-virtual-mouse</span>\n│   ├── README.md\n│   ├── demo.mp4\n│   └── source\n└── <span style='color: var(--primary); font-weight: bold;'>ecommerce-platform</span>\n    ├── README.md\n    ├── screenshots\n    └── source</div>",
      "cat projects/secure-login-system": "<div><div style='color: var(--primary); font-size: 1.1em; font-weight: bold;'>Secure Login System</div><br><div style='color: var(--text-secondary);'>Status</div><div>Production Ready</div><br><div style='color: var(--text-secondary);'>Overview</div><div>A modern authentication platform built with security-first principles<br>to protect users against common web attacks.</div><br><div style='color: var(--text-secondary);'>Key Features</div><div style='margin-top: 5px; margin-bottom: 10px;'>• Secure User Registration<br>• Secure Login<br>• Password Hashing (Argon2 / bcrypt)<br>• JWT Authentication<br>• Role-Based Authorization<br>• Protected Routes<br>• Email Verification<br>• Password Reset<br>• Session Management<br>• Input Validation<br>• SQL Injection Prevention<br>• XSS Protection<br>• CSRF Protection<br>• Rate Limiting<br>• Audit Logging</div><div style='color: var(--text-secondary);'>Tech Stack</div><div style='margin-top: 5px;'>React<br>Node.js<br>Express.js<br>MongoDB<br>JWT</div></div>",
      "cat projects/client-portfolio": "<div><div style='color: var(--primary); font-size: 1.1em; font-weight: bold;'>Client Portfolio Website</div><br><div style='color: var(--text-secondary);'>Role</div><div>Full-Stack Developer &amp; UI/UX Designer</div><br><div style='color: var(--text-secondary);'>Overview</div><div>Designed and developed a premium business portfolio for a client,<br>focusing on performance, user experience, and modern web animations.</div><br><div style='color: var(--text-secondary);'>Highlights</div><div style='margin-top: 5px; margin-bottom: 10px;'>• Complete UI/UX Design<br>• Responsive Layout<br>• GSAP Motion Graphics<br>• Custom Cursor Animations<br>• Smooth Scrolling<br>• Interactive Components<br>• SEO Optimization<br>• Performance Optimization<br>• Cross-Browser Compatibility</div><div style='color: var(--text-secondary);'>Tech Stack</div><div style='margin-top: 5px;'>React<br>Tailwind CSS<br>GSAP<br>Framer Motion</div></div>",
      "cat projects/campus-connector": "<div><div style='color: var(--primary); font-size: 1.1em; font-weight: bold;'>Campus Connector</div><br><div style='color: var(--text-secondary);'>Overview</div><div>A student collaboration platform that enables knowledge sharing,<br>resource exchange, and peer-to-peer academic collaboration.</div><br><div style='color: var(--text-secondary);'>Features</div><div style='margin-top: 5px; margin-bottom: 10px;'>• Authentication<br>• Student Profiles<br>• Resource Upload<br>• Search &amp; Filters<br>• Secure Access Control<br>• Responsive Dashboard</div><div style='color: var(--text-secondary);'>Tech Stack</div><div style='margin-top: 5px;'>React<br>Node.js<br>Express<br>MongoDB</div></div>",
      "cat projects/ai-virtual-mouse": "<div><div style='color: var(--primary); font-size: 1.1em; font-weight: bold;'>AI Virtual Mouse</div><br><div style='color: var(--text-secondary);'>Overview</div><div>An AI-powered computer vision application that replaces traditional<br>mouse interactions using real-time hand gesture recognition.</div><br><div style='color: var(--text-secondary);'>Features</div><div style='margin-top: 5px; margin-bottom: 10px;'>• Cursor Control<br>• Left Click<br>• Right Click<br>• Drag &amp; Drop<br>• Volume Control<br>• Media Controls<br>• Presentation Mode<br>• Gesture Recognition<br>• Hand Tracking<br>• Smooth Cursor Movement</div><div style='color: var(--text-secondary);'>Technologies</div><div style='margin-top: 5px;'>Python<br>OpenCV<br>MediaPipe<br>PyAutoGUI</div></div>",
      "cat projects/ecommerce-platform": "<div><div style='color: var(--primary); font-size: 1.1em; font-weight: bold;'>E-Commerce Platform</div><br><div style='color: var(--text-secondary);'>Overview</div><div>A scalable online shopping platform with secure authentication,<br>responsive design, and an intuitive user experience.</div><br><div style='color: var(--text-secondary);'>Features</div><div style='margin-top: 5px; margin-bottom: 10px;'>• User Authentication<br>• Product Catalog<br>• Shopping Cart<br>• Wishlist<br>• Order Management<br>• Payment Integration<br>• Admin Dashboard<br>• Product Search<br>• Responsive Design</div><div style='color: var(--text-secondary);'>Tech Stack</div><div style='margin-top: 5px;'>React<br>Node.js<br>Express<br>MongoDB</div></div>",
      "contact": "<div><div style='color: var(--primary); font-weight: bold;'>Email</div><div style='margin-bottom: 15px;'><a href='mailto:naveenn25@karunya.edu.in' style='color: inherit; text-decoration: underline;'>naveenn25@karunya.edu.in</a></div><div style='color: var(--primary); font-weight: bold;'>GitHub</div><div style='margin-bottom: 15px;'><a href='https://github.com/naveenn25-droid' target='_blank' style='color: inherit; text-decoration: underline;'>github.com/naveenn25-droid</a></div><div style='color: var(--primary); font-weight: bold;'>LinkedIn</div><div style='margin-bottom: 15px;'><a href='https://www.linkedin.com/in/naveen-n-b17a59419' target='_blank' style='color: inherit; text-decoration: underline;'>www.linkedin.com/in/naveen-n-b17a59419</a></div></div>",
      "cat contact": "<div><div style='color: var(--primary); font-weight: bold;'>Email</div><div style='margin-bottom: 15px;'><a href='mailto:naveenn25@karunya.edu.in' style='color: inherit; text-decoration: underline;'>naveenn25@karunya.edu.in</a></div><div style='color: var(--primary); font-weight: bold;'>GitHub</div><div style='margin-bottom: 15px;'><a href='https://github.com/naveenn25-droid' target='_blank' style='color: inherit; text-decoration: underline;'>github.com/naveenn25-droid</a></div><div style='color: var(--primary); font-weight: bold;'>LinkedIn</div><div style='margin-bottom: 15px;'><a href='https://www.linkedin.com/in/naveen-n-b17a59419' target='_blank' style='color: inherit; text-decoration: underline;'>www.linkedin.com/in/naveen-n-b17a59419</a></div></div>",
      "clear": ""
    };
    
    let isTyping = false;
    const hiddenInput = document.getElementById('terminal-hidden-input');
    
    const scrollToBottom = () => {
      terminalBody.scrollTop = terminalBody.scrollHeight;
    };
    
    const updateInputDisplay = () => {
      if (isTyping) return;
      const val = hiddenInput ? hiddenInput.value : '';
      const pos = hiddenInput ? hiddenInput.selectionStart : 0;
      
      const before = val.substring(0, pos);
      let charAt = val.substring(pos, pos + 1);
      const after = val.substring(pos + 1);
      
      if (charAt === '' || charAt === ' ') {
          charAt = '\u00A0';
      }
      
      inputText.innerHTML = '';
      inputText.appendChild(document.createTextNode(before));
      
      const cursorSpan = document.createElement('span');
      cursorSpan.className = 'terminal-cursor';
      cursorSpan.textContent = charAt;
      inputText.appendChild(cursorSpan);
      
      if (after) {
          inputText.appendChild(document.createTextNode(after));
      }
    };
    
    const typeLine = (text, element, speed = 30, callback) => {
      let i = 0;
      element.innerHTML = "";
      const interval = setInterval(() => {
        element.innerHTML += text.charAt(i);
        i++;
        scrollToBottom();
        if (i >= text.length) {
          clearInterval(interval);
          if (callback) setTimeout(callback, 200);
        }
      }, speed);
    };
    
    const runBootSequence = (index = 0) => {
      isTyping = true;
      if (index < bootLines.length) {
        const line = document.createElement('div');
        line.className = 'terminal-output-line';
        line.style.whiteSpace = 'pre-wrap';
        if (bootLines[index].includes('█')) {
            line.style.color = 'var(--primary)';
            line.style.letterSpacing = '0px';
            line.style.lineHeight = '1.1';
            line.style.fontFamily = 'monospace';
        }
        output.appendChild(line);
        typeLine(bootLines[index], line, 5, () => runBootSequence(index + 1));
      } else {
        inputLine.style.display = 'flex';
        isTyping = false;
        scrollToBottom();
          if (hiddenInput) {
            hiddenInput.value = '';
            hiddenInput.focus({ preventScroll: true });
            updateInputDisplay();
          }
      }
    };
    
    // Start boot sequence
    runBootSequence();

    const executeCommand = (cmd, simulateTyping = false) => {
        isTyping = true;
        inputLine.style.display = 'none';
        
        const cmdLine = document.createElement('div');
        cmdLine.className = 'terminal-output-line';
        cmdLine.innerHTML = `<span class="terminal-prompt">guest@portfolio:~$</span><span class="cmd-text"></span>`;
        output.appendChild(cmdLine);
        
        const cmdTextSpan = cmdLine.querySelector('.cmd-text');
        
        const finishCommand = () => {
          if (cmd === "clear") {
            output.innerHTML = '';
          } else if (commandsData[cmd]) {
            const outLine = document.createElement('div');
            outLine.className = 'terminal-output-content terminal-output-line';
            outLine.innerHTML = commandsData[cmd];
            output.appendChild(outLine);
          } else if (cmd.trim() !== "") {
            const errLine = document.createElement('div');
            errLine.className = 'terminal-output-content terminal-output-line';
            errLine.style.color = '#FF5F56';
            errLine.innerHTML = `bash: ${cmd}: command not found. Try: help, whoami, skills, experience, ls projects/, tree projects/, contact, neofetch --stats, clear`;
            output.appendChild(errLine);
          }
          
          inputLine.style.display = 'flex';
          if (hiddenInput) hiddenInput.value = '';
          isTyping = false;
          scrollToBottom();
          if (hiddenInput) {
            hiddenInput.focus({ preventScroll: true });
            updateInputDisplay();
          }
        };

        if (simulateTyping) {
            typeLine(cmd, cmdTextSpan, 50, finishCommand);
        } else {
            cmdTextSpan.innerHTML = cmd;
            finishCommand();
        }
    };
    
    cmdBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (isTyping) return;
        const cmd = btn.getAttribute('data-cmd');
        if (!cmd) return;
        executeCommand(cmd, true);
      });
    });

    if (hiddenInput) {
      terminalBody.addEventListener('click', () => {
        if (!isTyping) hiddenInput.focus({ preventScroll: true });
      });

      hiddenInput.addEventListener('input', updateInputDisplay);
      hiddenInput.addEventListener('keyup', updateInputDisplay);
      hiddenInput.addEventListener('click', updateInputDisplay);

      hiddenInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const cmd = e.target.value.trim();
          if (cmd) {
             executeCommand(cmd, false);
          }
        } else {
          // ensure display updates on arrow keys immediately
          setTimeout(updateInputDisplay, 10);
        }
      });
    }
  };

  // Boot terminal immediately if it exists on the page
  const aboutSection = document.getElementById('about');
  if (aboutSection && !aboutSection.classList.contains('booted')) {
    aboutSection.classList.add('booted');
    if (typeof window.initTerminal === 'function') {
      window.initTerminal();
    }
  }

  // Parallax Background
  const parallaxCanvas = document.getElementById('particleCanvas');
  // Removed JS parallax because the canvas is now position: fixed.
  
  // Initialize DecryptedText on the hero heading
  const heroHeading = document.querySelector('.hero-content h1');
  if (heroHeading && window.DecryptedText) {
    // We remove the glitch class to prevent CSS conflicts with the character spans
    heroHeading.classList.remove('glitch');
    heroHeading.classList.add('decrypted-title');
    // And remove the data-text attribute just in case
    heroHeading.removeAttribute('data-text');
    
    new DecryptedText(heroHeading, {
      speed: 40,
      maxIterations: 12,
      sequential: true,
      revealDirection: 'start',
      animateOn: 'inViewHover',
      className: 'revealed-char',
      encryptedClassName: 'encrypted-char'
    });
  }
  
  // Initialize ScrambledText on project highlights
  const projectHighlights = document.querySelectorAll('.project-highlights li');
  if (projectHighlights.length > 0 && window.ScrambledText) {
    projectHighlights.forEach(li => {
      new ScrambledText(li, {
        radius: 100,
        duration: 1.2,
        speed: 0.5,
        scrambleChars: '.:',
        className: 'scrambled-text-container'
      });
    });
  }

  // Initialize TargetCursor
  if (window.TargetCursor && window.gsap) {
    new TargetCursor({
      targetSelector: 'a, button, .cmd-btn, .course-tag, .skill-bar, .social-links a',
      spinDuration: 2,
      hideDefaultCursor: true,
      hoverDuration: 0.2,
      parallaxOn: true,
      cursorColor: '#ffffff',
      cursorColorOnTarget: '#00ffd5' // Theme cyan color
    });
  }
});
