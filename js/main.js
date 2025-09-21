// Scroll to top functionality
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Countdown timer for deals
function updateDealsTimer() {
    const timer = document.getElementById('dealsTimer');
    if (!timer) return;
    
    // Set end time (12 hours from now for demo)
    const endTime = new Date();
    endTime.setHours(endTime.getHours() + 12);
    
    function updateTimer() {
        const now = new Date();
        const timeLeft = endTime - now;
        
        if (timeLeft <= 0) {
            timer.textContent = "00:00:00";
            return;
        }
        
        const hours = Math.floor(timeLeft / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
        
        timer.textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    
    updateTimer();
    setInterval(updateTimer, 1000);
}

// Newsletter subscription
function setupNewsletter() {
    const newsletterForm = document.querySelector('.newsletter-form');
    if (!newsletterForm) return;
    
    const button = newsletterForm.querySelector('button');
    const input = newsletterForm.querySelector('input[type="email"]');
    
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        if (!input.value || !input.value.includes('@')) {
            alert('Please enter a valid email address');
            return;
        }
        
        // Simulate subscription
        alert('Thank you for subscribing! You\'ll receive the best deals in your inbox.');
        input.value = '';
    });
}

// Handle search on Enter key
function setupSearchHandlers() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            searchProducts();
        }
    });
}

// Category selection visual feedback
function setupCategoryCards() {
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove active class from all cards
            categoryCards.forEach(c => c.classList.remove('active'));
            // Add active class to clicked card
            this.classList.add('active');
        });
    });
}

// Sticky header scroll effect
function setupStickyHeader() {
    let lastScroll = 0;
    const header = document.querySelector('.main-header');
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll <= 0) {
            header.classList.remove('scroll-up');
            return;
        }
        
        if (currentScroll > lastScroll && !header.classList.contains('scroll-down')) {
            // Scrolling down
            header.classList.remove('scroll-up');
            header.classList.add('scroll-down');
        } else if (currentScroll < lastScroll && header.classList.contains('scroll-down')) {
            // Scrolling up
            header.classList.remove('scroll-down');
            header.classList.add('scroll-up');
        }
        
        lastScroll = currentScroll;
    });
}

// Cart functionality (simulated)
function setupCart() {
    const cartElement = document.querySelector('.cart');
    const cartCount = document.querySelector('.cart-count');
    
    if (cartElement) {
        cartElement.addEventListener('click', function() {
            alert('Cart functionality coming soon! This will show items you\'ve saved for comparison.');
        });
    }
}

// Account menu
function setupAccountMenu() {
    const accountItems = document.querySelectorAll('.nav-item');
    accountItems.forEach(item => {
        if (item.textContent.includes('Sign in')) {
            item.addEventListener('click', function() {
                alert('Sign in functionality coming soon! Create an account to save your favorite deals.');
            });
        }
    });
}

// Banner rotation (if multiple banners)
function setupBannerRotation() {
    const bannerSlides = document.querySelectorAll('.banner-slide');
    if (bannerSlides.length <= 1) return;
    
    let currentSlide = 0;
    
    function nextSlide() {
        bannerSlides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % bannerSlides.length;
        bannerSlides[currentSlide].classList.add('active');
    }
    
    // Rotate every 5 seconds
    setInterval(nextSlide, 5000);
}

// Lazy loading for images
function setupLazyLoading() {
    const images = document.querySelectorAll('.product-image');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                // In a real app, you'd load the actual image here
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Mobile menu toggle
function setupMobileMenu() {
    const menuButton = document.querySelector('.menu-item i.fa-bars');
    if (!menuButton) return;
    
    menuButton.parentElement.addEventListener('click', function() {
        // Toggle mobile menu (would need additional HTML for full implementation)
        console.log('Mobile menu clicked');
    });
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    updateDealsTimer();
    setupNewsletter();
    setupSearchHandlers();
    setupCategoryCards();
    setupStickyHeader();
    setupCart();
    setupAccountMenu();
    setupBannerRotation();
    setupLazyLoading();
    setupMobileMenu();
    
    // Add smooth scrolling for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Console welcome message
    console.log('%c🛒 Best Deals Marketplace', 'color: #dc2626; font-size: 20px; font-weight: bold;');
    console.log('%cFind amazing deals from top retailers!', 'color: #666; font-size: 14px;');
});

// Export functions for global use
window.scrollToTop = scrollToTop;