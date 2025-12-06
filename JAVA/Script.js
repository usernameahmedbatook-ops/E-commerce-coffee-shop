// DOM Elements
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const cartCount = document.querySelector('.cart-count');
const header = document.querySelector('header');

// Initialize cart from localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Enhanced Product Data with real coffee images
const products = [
    // Coffee Beans
    {
        id: 1,
        name: "A.BATOOK Special Blend",
        description: "Our signature house blend with chocolate and nutty notes",
        price: 24.99,
        category: "beans",
        image: "https://images.unsplash.com/photo-1587734195503-904137cec4a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80",
        roast: "Medium",
        origin: "Brazil, Colombia, Ethiopia"
    },
    {
        id: 2,
        name: "Ethiopian Yirgacheffe",
        description: "Bright, floral notes with citrus undertones",
        price: 22.99,
        category: "beans",
        image: "https://images.unsplash.com/photo-1587734195503-904137cec4a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80",
        roast: "Light",
        origin: "Ethiopia"
    },
    {
        id: 3,
        name: "Colombian Supremo",
        description: "Rich, nutty flavor with caramel sweetness",
        price: 20.99,
        category: "beans",
        image: "https://images.unsplash.com/photo-1587734195503-904137cec4a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80",
        roast: "Medium-Dark",
        origin: "Colombia"
    },
    {
        id: 4,
        name: "Kenyan AA",
        description: "Bold, wine-like acidity with berry notes",
        price: 25.99,
        category: "beans",
        image: "https://images.unsplash.com/photo-1587734195503-904137cec4a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80",
        roast: "Medium",
        origin: "Kenya"
    },
    {
        id: 5,
        name: "Sumatra Mandheling",
        description: "Earthly, spicy with low acidity",
        price: 23.99,
        category: "beans",
        image: "https://images.unsplash.com/photo-1587734195503-904137cec4a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80",
        roast: "Dark",
        origin: "Indonesia"
    },
    {
        id: 6,
        name: "Guatemalan Antigua",
        description: "Chocolate, caramel with smoky finish",
        price: 21.99,
        category: "beans",
        image: "https://images.unsplash.com/photo-1587734195503-904137cec4a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80",
        roast: "Medium",
        origin: "Guatemala"
    },
    {
        id: 7,
        name: "Dark Roast Espresso",
        description: "Bold, intense with dark chocolate notes",
        price: 19.99,
        category: "beans",
        image: "https://images.unsplash.com/photo-1587734195503-904137cec4a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80",
        roast: "Dark",
        origin: "Brazil"
    },
    {
        id: 8,
        name: "Decaf Colombian",
        description: "Smooth, chocolatey without caffeine",
        price: 21.99,
        category: "beans",
        image: "https://images.unsplash.com/photo-1587734195503-904137cec4a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80",
        roast: "Medium",
        origin: "Colombia"
    },

    // Hot Drinks
    {
        id: 9,
        name: "Cappuccino",
        description: "Classic espresso with steamed milk foam",
        price: 4.99,
        category: "drinks",
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80",
        size: "Regular",
        temperature: "Hot"
    },
    {
        id: 10,
        name: "Caramel Macchiato",
        description: "Espresso with vanilla and caramel drizzle",
        price: 5.49,
        category: "drinks",
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80",
        size: "Regular",
        temperature: "Hot"
    },
    {
        id: 11,
        name: "Turkish Coffee",
        description: "Traditional finely ground coffee",
        price: 5.99,
        category: "drinks",
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80",
        size: "Small",
        temperature: "Hot"
    },
    {
        id: 12,
        name: "Mocha Latte",
        description: "Espresso with chocolate and steamed milk",
        price: 5.79,
        category: "drinks",
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80",
        size: "Regular",
        temperature: "Hot"
    },
    {
        id: 13,
        name: "Iced Americano",
        description: "Refreshing cold brew over ice",
        price: 4.49,
        category: "drinks",
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80",
        size: "Large",
        temperature: "Cold"
    },
    {
        id: 14,
        name: "Flat White",
        description: "Ristretto shots with velvety microfoam",
        price: 5.29,
        category: "drinks",
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80",
        size: "Regular",
        temperature: "Hot"
    },
    {
        id: 15,
        name: "Hazelnut Latte",
        description: "Smooth latte with hazelnut syrup",
        price: 5.69,
        category: "drinks",
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80",
        size: "Regular",
        temperature: "Hot"
    },
    {
        id: 16,
        name: "Matcha Green Tea Latte",
        description: "Premium matcha with steamed milk",
        price: 6.29,
        category: "drinks",
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80",
        size: "Regular",
        temperature: "Hot"
    },

    // Pastries
    {
        id: 17,
        name: "Blueberry Muffin",
        description: "Freshly baked with real blueberries",
        price: 3.49,
        category: "pastries",
        image: "https://images.unsplash.com/photo-1576866209830-589e1bfbaa4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80"
    },
    {
        id: 18,
        name: "Chocolate Croissant",
        description: "Buttery croissant with rich chocolate",
        price: 4.29,
        category: "pastries",
        image: "https://images.unsplash.com/photo-1576866209830-589e1bfbaa4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80"
    },
    {
        id: 19,
        name: "Almond Danish",
        description: "Flaky pastry with almond filling",
        price: 4.79,
        category: "pastries",
        image: "https://images.unsplash.com/photo-1576866209830-589e1bfbaa4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80"
    },
    {
        id: 20,
        name: "Cinnamon Roll",
        description: "Soft roll with cinnamon swirls and icing",
        price: 4.49,
        category: "pastries",
        image: "https://images.unsplash.com/photo-1576866209830-589e1bfbaa4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80"
    },
    {
        id: 21,
        name: "Cheese Danish",
        description: "Cream cheese filled pastry",
        price: 4.59,
        category: "pastries",
        image: "https://images.unsplash.com/photo-1576866209830-589e1bfbaa4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80"
    },
    {
        id: 22,
        name: "Chocolate Chip Cookie",
        description: "Freshly baked with chocolate chips",
        price: 2.99,
        category: "pastries",
        image: "https://images.unsplash.com/photo-1576866209830-589e1bfbaa4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80"
    },
    {
        id: 23,
        name: "Apple Turnover",
        description: "Flaky pastry with apple filling",
        price: 4.39,
        category: "pastries",
        image: "https://images.unsplash.com/photo-1576866209830-589e1bfbaa4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80"
    },
    {
        id: 24,
        name: "Banana Bread",
        description: "Moist banana bread with walnuts",
        price: 3.99,
        category: "pastries",
        image: "https://images.unsplash.com/photo-1576866209830-589e1bfbaa4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80"
    }
];

// Featured products (first 6 products)
const featuredProducts = products.slice(0, 6);

// Scroll-to-top button functionality
function initScrollToTop() {
    // Create scroll-to-top button
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background-color: var(--primary);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        z-index: 1000;
        box-shadow: var(--shadow);
        transition: var(--transition);
        opacity: 0;
        transform: translateY(20px);
    `;

    document.body.appendChild(scrollToTopBtn);

    // Create scroll-to-bottom button
    const scrollToBottomBtn = document.createElement('button');
    scrollToBottomBtn.className = 'scroll-to-bottom';
    scrollToBottomBtn.innerHTML = '<i class="fas fa-chevron-down"></i>';
    scrollToBottomBtn.style.cssText = `
        position: fixed;
        bottom: 90px;
        right: 30px;
        width: 50px;
        height: 50px;
        background-color: var(--secondary);
        color: var(--dark);
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        z-index: 1000;
        box-shadow: var(--shadow);
        transition: var(--transition);
        opacity: 0;
        transform: translateY(20px);
    `;

    document.body.appendChild(scrollToBottomBtn);

    // Show/hide buttons on scroll
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Scroll-to-top button
        if (scrollTop > 300) {
            scrollToTopBtn.style.display = 'flex';
            setTimeout(() => {
                scrollToTopBtn.style.opacity = '1';
                scrollToTopBtn.style.transform = 'translateY(0)';
            }, 10);
        } else {
            scrollToTopBtn.style.opacity = '0';
            scrollToTopBtn.style.transform = 'translateY(20px)';
            setTimeout(() => {
                if (scrollTop <= 300) scrollToTopBtn.style.display = 'none';
            }, 300);
        }

        // Scroll-to-bottom button (only show when not at bottom)
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrolledToBottom = (windowHeight + scrollTop) >= documentHeight - 100;

        if (!scrolledToBottom && scrollTop > 100) {
            scrollToBottomBtn.style.display = 'flex';
            setTimeout(() => {
                scrollToBottomBtn.style.opacity = '1';
                scrollToBottomBtn.style.transform = 'translateY(0)';
            }, 10);
        } else {
            scrollToBottomBtn.style.opacity = '0';
            scrollToBottomBtn.style.transform = 'translateY(20px)';
            setTimeout(() => {
                if (scrolledToBottom || scrollTop <= 100) scrollToBottomBtn.style.display = 'none';
            }, 300);
        }

        // Header scroll effect
        if (header) {
            if (scrollTop > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    });

    // Scroll to top function
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Scroll to bottom function
    scrollToBottomBtn.addEventListener('click', () => {
        window.scrollTo({
            top: document.documentElement.scrollHeight,
            behavior: 'smooth'
        });
    });

    // Hover effects
    [scrollToTopBtn, scrollToBottomBtn].forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'scale(1.1)';
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'scale(1)';
        });

        btn.addEventListener('mousedown', () => {
            btn.style.transform = 'scale(0.95)';
        });

        btn.addEventListener('mouseup', () => {
            btn.style.transform = 'scale(1.1)';
        });
    });
}

// Mobile Menu Toggle
if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.innerHTML = navLinks.classList.contains('active')
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        if (menuToggle) {
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
});

// Update cart count
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
    }
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Add to cart function
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }

    updateCartCount();
    showNotification(`${product.name} added to cart!`, 'success');

    // If on cart page, update cart display
    if (window.location.pathname.includes('cart.html')) {
        displayCartItems();
    }
}

// Remove from cart
function removeFromCart(productId) {
    const product = products.find(p => p.id === productId);
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();

    if (product) {
        showNotification(`${product.name} removed from cart`, 'warning');
    } else {
        showNotification('Item removed from cart', 'warning');
    }

    if (window.location.pathname.includes('cart.html')) {
        displayCartItems();
    }
}

// Update quantity in cart
function updateQuantity(productId, newQuantity) {
    const product = products.find(p => p.id === productId);

    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }

    const item = cart.find(item => item.id === productId);
    if (item) {
        const oldQuantity = item.quantity;
        item.quantity = newQuantity;
        updateCartCount();

        // Show notification for quantity change
        if (product) {
            if (newQuantity > oldQuantity) {
                showNotification(`Added ${newQuantity - oldQuantity} more ${product.name}(s)`, 'success');
            } else if (newQuantity < oldQuantity) {
                showNotification(`Removed ${oldQuantity - newQuantity} ${product.name}(s)`, 'warning');
            }
        }

        if (window.location.pathname.includes('cart.html')) {
            displayCartItems();
        }
    }
}

// Calculate cart total
function calculateCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
}

// Enhanced Notification System
function showNotification(message, type = 'success') {
    // Remove existing notifications
    document.querySelectorAll('.notification').forEach(notification => {
        notification.remove();
    });

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;

    // Set icon based on type
    let icon = 'fa-info-circle';
    if (type === 'success') icon = 'fa-check-circle';
    if (type === 'warning') icon = 'fa-exclamation-circle';
    if (type === 'error') icon = 'fa-times-circle';

    notification.innerHTML = `
        <div class="notification-icon">
            <i class="fas ${icon}"></i>
        </div>
        <div class="notification-content">
            <p class="notification-message">${message}</p>
            <p class="notification-time">Just now</p>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;

    // Add to body
    document.body.appendChild(notification);

    // Auto remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.classList.add('fade-out');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 3000);

    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            notification.classList.add('fade-out');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        });
    }
}

// Initialize page based on current URL
function initPage() {
    // Update cart count on all pages
    updateCartCount();

    // Get current page from URL
    const path = window.location.pathname;
    const page = path.split('/').pop();

    // Set active nav link
    setActiveNavLink(page);

    // Initialize scroll-to-top functionality
    initScrollToTop();

    // Add notification styles to head
    addNotificationStyles();
}

// Add notification styles to head
function addNotificationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 100px;
            right: 20px;
            background: white;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
            padding: 20px;
            display: flex;
            align-items: center;
            gap: 15px;
            min-width: 300px;
            max-width: 400px;
            z-index: 10000;
            transform: translateX(120%);
            animation: slideInRight 0.3s forwards;
            border-left: 4px solid;
        }
        
        .notification.success {
            border-left-color: #4CAF50;
        }
        
        .notification.warning {
            border-left-color: #ff9800;
        }
        
        .notification.error {
            border-left-color: #ff6b6b;
        }
        
        .notification-icon {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
        }
        
        .notification.success .notification-icon {
            background-color: rgba(76, 175, 80, 0.1);
            color: #4CAF50;
        }
        
        .notification.warning .notification-icon {
            background-color: rgba(255, 152, 0, 0.1);
            color: #ff9800;
        }
        
        .notification.error .notification-icon {
            background-color: rgba(255, 107, 107, 0.1);
            color: #ff6b6b;
        }
        
        .notification-content {
            flex: 1;
        }
        
        .notification-message {
            margin: 0 0 5px 0;
            font-weight: 500;
            color: #333;
        }
        
        .notification-time {
            margin: 0;
            font-size: 0.85rem;
            color: #888;
        }
        
        .notification-close {
            background: none;
            border: none;
            color: #999;
            cursor: pointer;
            padding: 5px;
            transition: color 0.3s;
        }
        
        .notification-close:hover {
            color: #333;
        }
        
        @keyframes slideInRight {
            to {
                transform: translateX(0);
            }
        }
        
        .notification.fade-out {
            transform: translateX(120%);
            transition: transform 0.3s;
        }
        
        @media (max-width: 576px) {
            .notification {
                min-width: 280px;
                right: 10px;
                left: 10px;
                max-width: calc(100% - 20px);
            }
        }
    `;
    document.head.appendChild(style);
}

// Set active navigation link based on current page
function setActiveNavLink(page) {
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.classList.remove('active');

        const linkHref = link.getAttribute('href');
        if (
            (page === 'index.html' && linkHref === 'index.html') ||
            (page === '' && linkHref === 'index.html') ||
            (page.endsWith('/') && linkHref === 'index.html') ||
            (linkHref === page)
        ) {
            link.classList.add('active');
        }
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initPage);

// Make functions available globally
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.calculateCartTotal = calculateCartTotal;
window.showNotification = showNotification;

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
});

// main.js - Add this for debugging
document.addEventListener('DOMContentLoaded', function() {
    console.log('Main.js loaded');
    
    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            console.log('Menu toggled');
        });
    }
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
    
    // Debug: Check if all scripts are loaded
    console.log('Scripts loaded:', {
        main: true,
        products: typeof products !== 'undefined'
    });
});