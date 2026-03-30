document.addEventListener('DOMContentLoaded', () => {

  // ============== LOADER ==============
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.style.opacity = '0';
    setTimeout(() => loader.style.display = 'none', 500);
  }, 1000); // Simulated loading


  // ============== 3D CANVAS BACKGROUND ==============
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  
  let width, height;
  let particles = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  
  window.addEventListener('resize', resize);
  resize();

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2 + 1;
      this.speedX = (Math.random() - 0.5) * 1;
      this.speedY = (Math.random() - 0.5) * 1;
      this.color = Math.random() > 0.5 ? '#0ff' : '#b0f'; // cyan or purple
      this.alpha = Math.random() * 0.5 + 0.1;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.x > width) this.x = 0;
      if (this.x < 0) this.x = width;
      if (this.y > height) this.y = 0;
      if (this.y < 0) this.y = height;
    }

    draw() {
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function initParticles() {
    particles = [];
    let count = Math.floor((width * height) / 10000); // Responsive particle count
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, width, height);
    
    // Draw subtle gradient wave lines
    ctx.globalAlpha = 0.05;
    ctx.strokeStyle = '#0ff';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for(let i=0; i<width; i+=50) {
        ctx.moveTo(i, 0);
        ctx.lineTo(i + Math.sin(Date.now()*0.001)*50, height);
    }
    ctx.stroke();

    particles.forEach(p => {
      p.update();
      p.draw();
    });
    
    requestAnimationFrame(animateCanvas);
  }

  initParticles();
  animateCanvas();


  // ============== MOBILE NAV ==============
  const hamburger = document.getElementById('hamburger');
  const navContent = document.getElementById('nav-content');
  const navOverlay = document.getElementById('nav-overlay');
  
  const toggleNav = () => {
    hamburger.classList.toggle('active');
    navContent.classList.toggle('active');
    if (navOverlay) navOverlay.classList.toggle('active');
  };

  const closeNav = () => {
    hamburger.classList.remove('active');
    navContent.classList.remove('active');
    if (navOverlay) navOverlay.classList.remove('active');
  };

  hamburger.addEventListener('click', toggleNav);

  if (navOverlay) {
    navOverlay.addEventListener('click', closeNav);
  }

  // Close nav when clicking a link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', closeNav);
  });


  // ============== 3D TILT EFFECT ==============
  const cards = document.querySelectorAll('.tilt-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -15; // Max rotation angle
      const rotateY = ((x - centerX) / centerX) * 15;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
  });


  // ============== AUTHENTICATION LOGIC ==============
  const modalOverlay = document.getElementById('auth-modal');
  const loginFormContainer = document.getElementById('login-form-container');
  const signupFormContainer = document.getElementById('signup-form-container');
  
  const navLoginBtn = document.getElementById('nav-login-btn');
  const navSignupBtn = document.getElementById('nav-signup-btn');
  const closeBtn = document.querySelector('.close-btn');

  const showLogin = () => {
    loginFormContainer.style.display = 'block';
    signupFormContainer.style.display = 'none';
    modalOverlay.classList.add('active');
    document.getElementById('login-error').innerText = '';
  };

  const showSignup = () => {
    signupFormContainer.style.display = 'block';
    loginFormContainer.style.display = 'none';
    modalOverlay.classList.add('active');
    document.getElementById('signup-error').innerText = '';
  };

  const closeModal = () => modalOverlay.classList.remove('active');

  navLoginBtn.addEventListener('click', showLogin);
  navSignupBtn.addEventListener('click', showSignup);
  closeBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', e => {
    if(e.target === modalOverlay) closeModal();
  });

  document.getElementById('switch-to-signup').addEventListener('click', (e) => {
    e.preventDefault();
    showSignup();
  });

  document.getElementById('switch-to-login').addEventListener('click', (e) => {
    e.preventDefault();
    showLogin();
  });

  // Database mock
  const USERS_KEY = 'neonx_users';
  const CURRENT_USER_KEY = 'neonx_current_user';

  function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  // Check auth state on load
  function updateUIState() {
    const currentUser = JSON.parse(localStorage.getItem(CURRENT_USER_KEY));
    
    if (currentUser) {
      // Logged in
      document.getElementById('auth-actions').style.display = 'none';
      document.getElementById('user-info').style.display = 'flex';
      document.getElementById('user-name-display').innerText = currentUser.name;
      
      // Show protected routes
      document.getElementById('protected-link').style.display = 'block';
      document.getElementById('dashboard').style.display = 'flex';
      document.getElementById('dash-username').innerText = currentUser.name;
      
    } else {
      // Logged out
      document.getElementById('auth-actions').style.display = 'flex';
      document.getElementById('user-info').style.display = 'none';
      
      // Hide protected routes
      document.getElementById('protected-link').style.display = 'none';
      document.getElementById('dashboard').style.display = 'none';
    }
  }

  // Initial Check
  updateUIState();

  // Signup Handling
  document.getElementById('signup-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const errorEl = document.getElementById('signup-error');

    let users = getUsers();
    if (users.find(u => u.email === email)) {
      errorEl.innerText = "Error: Authentication identity (email) already established in database.";
      return;
    }

    const newUser = { name, email, password };
    users.push(newUser);
    saveUsers(users);
    
    // Auto login
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
    e.target.reset();
    closeModal();
    updateUIState();
    
    // Scroll to dashboard
    document.getElementById('dashboard').scrollIntoView({behavior: 'smooth'});
  });

  // Login Handling
  document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const errorEl = document.getElementById('login-error');

    let users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
      e.target.reset();
      closeModal();
      updateUIState();
    } else {
      errorEl.innerText = "Error: Invalid credentials. Access denied.";
    }
  });

  // Logout Handling
  document.getElementById('logout-btn').addEventListener('click', () => {
    localStorage.removeItem(CURRENT_USER_KEY);
    updateUIState();
    document.getElementById('home').scrollIntoView({behavior: 'smooth'});
  });

});

// Global function for social login buttons
function socialPopup(provider) {
  alert(`Backend required for ${provider} social login integration.`);
}
