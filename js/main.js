/**
 * main.js
 * 포트폴리오 웹사이트 메인 JavaScript
 */

// ============================================================
// 다크 모드 관리
// ============================================================

/**
 * 테마 초기화
 * 사용자의 이전 선택 또는 시스템 설정을 확인합니다.
 */
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    // 사용자가 이전에 선택한 테마 또는 시스템 설정 사용
    const isDark = savedTheme === 'dark' || (savedTheme === null && prefersDark);

    if (isDark) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }

    updateThemeIcons();
}

/**
 * 테마 아이콘 업데이트
 * 현재 테마에 따라 아이콘을 표시/숨김
 */
function updateThemeIcons() {
    const sunIcon = document.getElementById('sunIcon');
    const moonIcon = document.getElementById('moonIcon');

    if (document.documentElement.classList.contains('dark')) {
        sunIcon.classList.add('hidden');
        moonIcon.classList.remove('hidden');
    } else {
        sunIcon.classList.remove('hidden');
        moonIcon.classList.add('hidden');
    }
}

/**
 * 테마 토글
 * 라이트 모드와 다크 모드를 전환합니다.
 */
function toggleTheme() {
    const htmlElement = document.documentElement;
    const isDark = htmlElement.classList.toggle('dark');

    // 선택 저장
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeIcons();
}

// ============================================================
// 네비게이션 관리
// ============================================================

/**
 * 활성 네비게이션 링크 업데이트
 * 현재 스크롤 위치에 따라 활성 링크를 하이라이트합니다.
 */
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let currentSection = '';

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

/**
 * 모바일 메뉴 토글
 */
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('hidden');
}

/**
 * 모바일 메뉴 닫기
 */
function closeMobileMenu() {
    document.getElementById('mobileMenu').classList.add('hidden');
}

// ============================================================
// 폼 처리
// ============================================================

/**
 * 이메일 검증
 * @param {string} email 검증할 이메일
 * @returns {boolean} 유효한 이메일 여부
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * 폼 제출 처리
 * @param {Event} e 폼 제출 이벤트
 */
async function handleFormSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // 유효성 검사
    if (!name) {
        alert('이름을 입력해주세요.');
        return;
    }

    if (!email || !validateEmail(email)) {
        alert('유효한 이메일을 입력해주세요.');
        return;
    }

    if (!message) {
        alert('메시지를 입력해주세요.');
        return;
    }

    // 제출 처리
    try {
        // 버튼 상태 변경 (로딩)
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '전송 중...';
        submitBtn.disabled = true;

        // FormData 생성
        const formData = new FormData();
        formData.append('name', name);
        formData.append('email', email);
        formData.append('message', message);

        // FormSubmit AJAX 엔드포인트로 전송
        const response = await fetch('https://formsubmit.co/ajax/your-email@example.com', {
            method: 'POST',
            headers: { 'Accept': 'application/json' },
            body: formData
        });

        const result = await response.json();

        if (response.ok && (result.success === 'true' || result.success === true)) {
            alert('메시지가 전송되었습니다. 감사합니다!');
            form.reset();
        } else {
            throw new Error(result.message || '전송 실패');
        }

        // 버튼 복구
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    } catch (error) {
        console.error('폼 제출 오류:', error);
        alert('오류가 발생했습니다. 다시 시도해주세요.');

        // 버튼 복구
        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.textContent = '전송하기';
        submitBtn.disabled = false;
    }
}

// ============================================================
// PDF 다운로드
// ============================================================

/**
 * 이력서를 PDF로 다운로드합니다.
 * window.print()를 활용하며 @media print 스타일로 레이아웃이 최적화됩니다.
 */
function downloadResume() {
    window.print();
}

// ============================================================
// 스무스 스크롤
// ============================================================

/**
 * 모든 앵커 링크에 스무스 스크롤 추가
 */
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // 모바일 메뉴 닫기
                closeMobileMenu();

                // 스무스 스크롤
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                });
            }
        });
    });
}

// ============================================================
// Intersection Observer (페이드인 애니메이션)
// ============================================================

/**
 * 뷰포트 진입 애니메이션 설정
 */
function setupIntersectionObserver() {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.1,
        }
    );

    document.querySelectorAll('section').forEach((section) => {
        section.style.opacity = '0';
        observer.observe(section);
    });
}

// ============================================================
// 초기화
// ============================================================

/**
 * 페이지 로드 시 초기화
 */
document.addEventListener('DOMContentLoaded', function () {
    // 테마 초기화
    initializeTheme();

    // 테마 토글 버튼
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    // 모바일 메뉴 토글
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }

    // 모바일 메뉴 링크 클릭
    document.querySelectorAll('#mobileMenu a').forEach((link) => {
        link.addEventListener('click', closeMobileMenu);
    });

    // 폼 제출
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }

    // 이력서 다운로드
    const downloadBtn = document.getElementById('downloadBtn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', downloadResume);
    }

    // 스무스 스크롤
    setupSmoothScroll();

    // Intersection Observer
    setupIntersectionObserver();
});

// ============================================================
// 스크롤 이벤트
// ============================================================

/**
 * 스크롤 시 활성 네비게이션 업데이트
 */
window.addEventListener('scroll', () => {
    updateActiveNavLink();
});

// 초기 실행
updateActiveNavLink();

// ============================================================
// 성능 최적화 (Debounce)
// ============================================================

/**
 * Debounce 함수
 * @param {Function} func 실행할 함수
 * @param {number} delay 지연 시간 (ms)
 * @returns {Function} Debounce된 함수
 */
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// 리사이즈 이벤트 최적화
window.addEventListener(
    'resize',
    debounce(() => {
        updateActiveNavLink();
    }, 250)
);
