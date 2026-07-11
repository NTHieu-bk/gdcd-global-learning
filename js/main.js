// ===================================================
//  main.js — App State, Navigation, Utilities
// ===================================================

// =================== STATE ===================
const AppState = {
  user: JSON.parse(localStorage.getItem('gdcdUser') || '{}'),
  
  setUser(data) {
    this.user = { ...this.user, ...data };
    localStorage.setItem('gdcdUser', JSON.stringify(this.user));
  },
  
  getXP() { return parseInt(localStorage.getItem('gdcdXP') || '0'); },
  addXP(amount) {
    const xp = this.getXP() + amount;
    localStorage.setItem('gdcdXP', xp);
    return xp;
  },
  
  isTeacher() { return this.user.role === 'teacher'; },
  isLoggedIn() { return !!this.user.name; }
};

// =================== TOAST ===================
function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  toast.innerHTML = `<span>${icons[type] || 'ℹ️'}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(100%)'; setTimeout(() => toast.remove(), 300); }, 3000);
}

// =================== NAVBAR ===================
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  // Scroll effect
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });

  // Hamburger menu
  const hamburger = document.querySelector('.nav-hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // Active link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href') || '';
    if (href.includes(currentPage) || (currentPage === 'index.html' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // Role badge
  updateRoleBadge();
}

function updateRoleBadge() {
  const badge = document.getElementById('role-badge');
  if (!badge) return;
  const user = AppState.user;
  if (user.name) {
    badge.textContent = user.role === 'teacher' ? `👩‍🏫 ${user.name}` : `🎓 ${user.name}`;
    badge.className = `nav-role-badge ${user.role === 'teacher' ? 'teacher' : 'student'}`;
  } else {
    badge.textContent = '👤 Chọn vai trò';
    badge.className = 'nav-role-badge student';
  }
}

// =================== PARTICLES ===================
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = Array.from({ length: 50 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 0.5,
    dx: (Math.random() - 0.5) * 0.3,
    dy: (Math.random() - 0.5) * 0.3,
    opacity: Math.random() * 0.5 + 0.1
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 212, 184, ${p.opacity})`;
      ctx.fill();
      p.x += p.dx; p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });
    requestAnimationFrame(draw);
  }
  draw();

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

// =================== TABS ===================
function initTabs(navSelector = '.tab-nav', contentSelector = '.tab-content') {
  const buttons = document.querySelectorAll(`${navSelector} .tab-btn`);
  const contents = document.querySelectorAll(contentSelector);
  
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      buttons.forEach(b => b.classList.remove('active'));
      contents.forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(target)?.classList.add('active');
    });
  });
}

// =================== SMOOTH SCROLL REVEAL ===================
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.animation = 'fadeInUp 0.5s ease forwards';
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.card, .stat-card, .culture-card, .quiz-card, .forum-post').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
  });
}

// =================== ROLE SELECTION MODAL ===================
function showRoleModal() {
  const modal = document.getElementById('role-modal');
  if (modal) { modal.classList.add('open'); return; }

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay open';
  overlay.id = 'role-modal';
  overlay.innerHTML = `
    <div class="modal" style="max-width:500px;">
      <div class="modal-header">
        <div>
          <h3 style="margin:0;">Chọn vai trò của bạn</h3>
          <p style="font-size:0.8rem;color:var(--text-muted);margin:0;">Để cá nhân hóa trải nghiệm học tập</p>
        </div>
        <button class="modal-close" onclick="closeRoleModal()">✕</button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label class="form-label">Họ và tên của bạn</label>
          <input class="form-input" id="modal-name" type="text" placeholder="Nguyễn Văn A" value="${AppState.user.name || ''}">
        </div>
        <div class="form-group">
          <label class="form-label">Lớp / Mã GV (tùy chọn)</label>
          <input class="form-input" id="modal-class" type="text" placeholder="8A1 hoặc GV001" value="${AppState.user.class || ''}">
        </div>
        <div class="role-selector" style="grid-template-columns:1fr 1fr;">
          <div class="role-card student ${AppState.user.role === 'student' ? 'selected' : ''}" onclick="selectRole('student', this)">
            <div class="role-emoji">🎓</div>
            <h3>Học sinh</h3>
            <p>Học tập, làm bài, khám phá văn hóa thế giới</p>
          </div>
          <div class="role-card teacher ${AppState.user.role === 'teacher' ? 'selected' : ''}" onclick="selectRole('teacher', this)">
            <div class="role-emoji">👩‍🏫</div>
            <h3>Giáo viên</h3>
            <p>Tạo đề, xem điểm, quản lý lớp học</p>
          </div>
        </div>
        <button class="btn btn-primary w-full" style="margin-top:1.5rem;" onclick="saveRole()">
          ✅ Xác nhận
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  document.getElementById('modal-name')?.focus();
}

let _selectedRole = AppState.user.role || 'student';

function selectRole(role, card) {
  _selectedRole = role;
  document.querySelectorAll('.role-card').forEach(c => c.classList.remove('selected'));
  card.classList.add('selected');
}

function saveRole() {
  const name = document.getElementById('modal-name')?.value.trim();
  const cls = document.getElementById('modal-class')?.value.trim();
  if (!name) { showToast('Hãy nhập tên của bạn!', 'error'); return; }
  AppState.setUser({ name, class: cls, role: _selectedRole });
  closeRoleModal();
  updateRoleBadge();
  showToast(`Chào mừng, ${name}! 🌏`, 'success');
  window.location.reload();
}

function closeRoleModal() {
  const modal = document.getElementById('role-modal');
  if (modal) { modal.classList.remove('open'); setTimeout(() => modal.remove(), 300); }
}

// =================== GLOBE SVG ANIMATION ===================
function createGlobe(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = `
    <svg width="280" height="280" viewBox="0 0 280 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="globe-grad" cx="35%" cy="35%">
          <stop offset="0%" stop-color="rgba(0,212,184,0.3)"/>
          <stop offset="100%" stop-color="rgba(124,58,237,0.15)"/>
        </radialGradient>
        <clipPath id="globe-clip">
          <circle cx="140" cy="140" r="120"/>
        </clipPath>
      </defs>
      <!-- Glow -->
      <circle cx="140" cy="140" r="130" fill="rgba(0,212,184,0.05)" filter="blur(20px)"/>
      <!-- Globe body -->
      <circle cx="140" cy="140" r="120" fill="url(#globe-grad)" stroke="rgba(0,212,184,0.4)" stroke-width="1.5"/>
      <!-- Grid lines -->
      <g clip-path="url(#globe-clip)" stroke="rgba(0,212,184,0.2)" stroke-width="0.8" fill="none">
        <!-- Latitude lines -->
        <ellipse cx="140" cy="140" rx="120" ry="30"/>
        <ellipse cx="140" cy="140" rx="120" ry="65"/>
        <ellipse cx="140" cy="140" rx="120" ry="100"/>
        <line x1="20" y1="140" x2="260" y2="140"/>
        <!-- Longitude lines -->
        <ellipse cx="140" cy="140" rx="30" ry="120"/>
        <ellipse cx="140" cy="140" rx="65" ry="120"/>
        <ellipse cx="140" cy="140" rx="100" ry="120"/>
        <line x1="140" y1="20" x2="140" y2="260"/>
      </g>
      <!-- Continents (simplified) -->
      <g clip-path="url(#globe-clip)" fill="rgba(0,212,184,0.25)" stroke="rgba(0,212,184,0.5)" stroke-width="0.5">
        <!-- Asia/Europe -->
        <path d="M145,75 Q175,70 190,85 Q210,90 215,110 Q210,125 195,128 Q175,140 155,135 Q140,130 138,115 Q135,95 145,75Z"/>
        <!-- Africa -->
        <path d="M135,115 Q150,112 160,125 Q165,145 155,165 Q145,178 132,175 Q120,165 118,148 Q116,130 125,118Z"/>
        <!-- Americas -->
        <path d="M75,90 Q88,85 95,98 Q100,112 95,125 Q88,138 78,135 Q68,125 65,112 Q63,98 75,90Z"/>
        <path d="M80,140 Q92,135 98,150 Q102,165 95,180 Q85,195 75,188 Q65,178 63,162 Q62,148 72,141Z"/>
        <!-- Australia -->
        <path d="M195,155 Q210,152 215,165 Q212,178 200,180 Q188,178 185,165 Q186,155 195,155Z"/>
      </g>
      <!-- Dots for cities -->
      <g fill="rgba(251,191,36,0.8)">
        <circle cx="165" cy="95" r="3"><animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite"/></circle>
        <circle cx="138" cy="120" r="2.5"><animate attributeName="opacity" values="0.3;1;0.3" dur="2.5s" repeatCount="indefinite"/></circle>
        <circle cx="85" cy="105" r="2.5"><animate attributeName="opacity" values="1;0.3;1" dur="1.8s" repeatCount="indefinite"/></circle>
        <circle cx="145" cy="148" r="2"><animate attributeName="opacity" values="0.5;1;0.5" dur="3s" repeatCount="indefinite"/></circle>
        <circle cx="200" cy="162" r="2"><animate attributeName="opacity" values="1;0.4;1" dur="2.2s" repeatCount="indefinite"/></circle>
      </g>
      <!-- Orbit ring -->
      <ellipse cx="140" cy="140" rx="138" ry="30" stroke="rgba(124,58,237,0.3)" stroke-width="1" fill="none" stroke-dasharray="4,6">
        <animateTransform attributeName="transform" type="rotate" from="0 140 140" to="360 140 140" dur="20s" repeatCount="indefinite"/>
      </ellipse>
    </svg>
  `;
}

// =================== MINI COUNTER ANIMATION ===================
function animateCounter(el, target, duration = 1500) {
  if (!el) return;
  const start = 0;
  const step = target / (duration / 16);
  let current = start;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current).toLocaleString();
    if (current >= target) clearInterval(timer);
  }, 16);
}

// =================== PAGE INIT ===================
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initParticles();
  initTabs();
  
  setTimeout(initScrollReveal, 100);
  
  // XP display update
  const xpEl = document.getElementById('xp-display');
  if (xpEl) xpEl.textContent = AppState.getXP();
  
  // Globe
  createGlobe('globe-container');
  
  // Show role modal if not set
  if (!AppState.isLoggedIn() && window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/')) {
    // Don't auto-show on first load, let user click
  }
});
