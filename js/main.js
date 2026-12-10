// 1. 기준값 (README에 명시)
const SCROLL_TOP_THRESHOLD = 300;
const NAV_SCROLL_THRESHOLD = 60;
const OBSERVER_THRESHOLD = 0.2;
const THEME_KEY = 'theme';

// 2. 요소 선택
const root = document.documentElement;
const header = document.querySelector('.site-header');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const anchorLinks = document.querySelectorAll('a[href^="#"]');
const themeToggle = document.querySelector('.theme-toggle');
const scrollTopBtn = document.querySelector('.scroll-top');
const sections = document.querySelectorAll('main section');

// 3. 햄버거 메뉴
const closeMenu = () => {
  navMenu.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
};

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  const isOpen = navMenu.classList.contains('active');
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

// 4. 부드러운 스크롤
anchorLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
    closeMenu();
  });
});

// 5. 스크롤: 스크롤 탑 버튼 · 네비게이션 배경
const handleScroll = () => {
  const { scrollY } = window;
  scrollTopBtn.classList.toggle('show', scrollY >= SCROLL_TOP_THRESHOLD);
  header.classList.toggle('scrolled', scrollY >= NAV_SCROLL_THRESHOLD);
};

window.addEventListener('scroll', handleScroll);
handleScroll();

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 6. 다크 모드: 상태 → 렌더링
let theme = localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';

const renderTheme = () => {
  const isDark = theme === 'dark';
  if (isDark) {
    root.setAttribute('data-theme', 'dark');
  } else {
    root.removeAttribute('data-theme');
  }
  themeToggle.textContent = isDark ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
};

themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem(THEME_KEY, theme);
  renderTheme();
});

renderTheme();

// 7. 스크롤 애니메이션
const observer = new IntersectionObserver((entries) => {
  entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    target.classList.add('visible');
    observer.unobserve(target);
  });
}, { threshold: OBSERVER_THRESHOLD });

sections.forEach((section) => {
  section.classList.add('fade-in');
  observer.observe(section);
});

// 8. 폼 UX: 유효성 상태 → 에러 메시지 렌더링
const form = document.querySelector('#contact-form');
const formStatus = document.querySelector('.form-status');
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validators = {
  name: (value) => (value ? '' : '이름을 입력해 주세요.'),
  email: (value) => {
    if (!value) return '이메일을 입력해 주세요.';
    return EMAIL_PATTERN.test(value) ? '' : '이메일 형식이 올바르지 않습니다. (예: name@example.com)';
  },
  message: (value) => (value ? '' : '메시지를 입력해 주세요.'),
};

const formErrors = { name: '', email: '', message: '' };

const validateField = ({ name, value }) => {
  formErrors[name] = validators[name](value.trim());
};

const renderFormErrors = () => {
  Object.entries(formErrors).forEach(([name, message]) => {
    const field = form.elements[name];
    document.querySelector(`#${name}-error`).textContent = message;
    field.classList.toggle('invalid', message !== '');
    field.setAttribute('aria-invalid', String(message !== ''));
  });
};

form.addEventListener('input', ({ target }) => {
  if (!(target.name in validators)) return;
  validateField(target);
  renderFormErrors();
  formStatus.textContent = '';
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  Object.keys(formErrors).forEach((name) => validateField(form.elements[name]));
  renderFormErrors();

  const isValid = Object.values(formErrors).every((message) => message === '');
  if (!isValid) {
    formStatus.textContent = '';
    return;
  }

  formStatus.textContent = '메시지가 전송되었습니다. 감사합니다!';
  form.reset();
});
