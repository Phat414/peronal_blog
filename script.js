// ===========================
// Theme Toggle Functionality
// ===========================
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.querySelector('.theme-icon');
const body = document.body;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
    body.classList.add('dark-theme');
    themeIcon.textContent = '☀️';
}

// Toggle theme on button click
themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-theme');

    // Update icon and save preference
    if (body.classList.contains('dark-theme')) {
        themeIcon.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }

    // Add a little rotation animation
    themeToggle.style.transform = 'rotate(360deg)';
    setTimeout(() => {
        themeToggle.style.transform = 'rotate(0deg)';
    }, 300);
});

// ===========================
// Newsletter Form Handling
// ===========================
const newsletterForm = document.querySelector('.newsletter-form');
const newsletterInput = document.querySelector('.newsletter-input');

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = newsletterInput.value;

    if (email) {
        // Show success message (in a real app, this would send to a server)
        alert(`Cảm ơn bạn đã đăng ký! 🎉\n\nChúng tôi đã ghi nhận email: ${email}`);
        newsletterInput.value = '';
    }
});

// ===========================
// Animate Elements on Scroll
// ===========================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all post cards
const postCards = document.querySelectorAll('.post-card');
postCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.animationDelay = `${index * 0.1}s`;
    observer.observe(card);
});

// ===========================
// Add Active State to Nav on Scroll
// ===========================
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    // Note: This would work better with section IDs matching nav hrefs
    // For now, just highlight "Trang chủ" when near top
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (window.scrollY < 100 && link.textContent === 'Trang chủ') {
            link.classList.add('active');
        }
    });
});

// ===========================
// Header Shadow on Scroll
// ===========================
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = 'var(--shadow-md)';
    } else {
        header.style.boxShadow = 'var(--shadow-sm)';
    }
});

// ===========================
// Read More Links - Navigation Enabled
// ===========================
// Blog post links now work as normal HTML links
// Removed code that was blocking navigation with e.preventDefault()

// ===========================
// Add Hover Effect Sound (Optional)
// ===========================
// Uncomment if you want to add subtle interactions
/*
postCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });
});
*/

// ===========================
// Console Message
// ===========================
console.log('%c✨ Mừng bạn đến với Blog của Phát! ✨', 'color: #2563eb; font-size: 20px; font-weight: bold;');
console.log('%cWebsite này được xây dựng với ❤️ và JavaScript', 'color: #ec4899; font-size: 14px;');
