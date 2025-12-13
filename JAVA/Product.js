// products.js - UPDATED FOR NAVIGATION LINKS
document.addEventListener('DOMContentLoaded', function() {
    console.log('Products page loaded');
    
    // Setup navigation buttons
    setupNavigation();
    
    // Setup sort functionality
    setupSort();
    
    // Setup add to cart buttons
    setupCartButtons();
    
    // Initialize cart count
    initializeCartCount();
    
    // Setup scroll spy for active nav
    setupScrollSpy();
});

// Setup navigation buttons
function setupNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    
    console.log('Setting up navigation... Found', navButtons.length, 'nav buttons');
    
    navButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Navigation button clicked:', this.textContent.trim());
            
            const filter = this.getAttribute('data-filter');
            console.log('Filter value:', filter);
            
            // Update active button
            navButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Scroll to section (handled by href)
            // No need for additional code as href will handle scrolling
            
            // Apply sort to the section
            const sortSelect = document.getElementById('sort-by');
            if (sortSelect && sortSelect.value !== 'default') {
                sortProductsInSection(filter, sortSelect.value);
            }
        });
    });
}

// Setup scroll spy to update active nav based on visible section
function setupScrollSpy() {
    const sections = document.querySelectorAll('.category-section');
    const navButtons = document.querySelectorAll('.nav-btn');
    
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                const filter = entry.target.getAttribute('data-category');
                
                // Update active nav button
                navButtons.forEach(btn => {
                    btn.classList.remove('active');
                    if (btn.getAttribute('data-filter') === filter) {
                        btn.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Sort products in specific section
function sortProductsInSection(category, sortBy) {
    const section = document.getElementById(category);
    if (!section) return;
    
    const productsGrid = section.querySelector('.products-grid');
    if (!productsGrid) return;
    
    const productCards = Array.from(productsGrid.querySelectorAll('.product-card'));
    
    console.log(`Sorting ${productCards.length} products in ${category} section by: ${sortBy}`);
    
    if (productCards.length === 0) return;
    
    // Sort the array of product cards
    productCards.sort((a, b) => {
        switch(sortBy) {
            case 'price-low':
                const priceA = parseFloat(a.getAttribute('data-price')) || 0;
                const priceB = parseFloat(b.getAttribute('data-price')) || 0;
                return priceA - priceB;
                
            case 'price-high':
                const priceC = parseFloat(a.getAttribute('data-price')) || 0;
                const priceD = parseFloat(b.getAttribute('data-price')) || 0;
                return priceD - priceC;
                
            case 'name':
                const nameA = a.querySelector('h3')?.textContent.toLowerCase() || '';
                const nameB = b.querySelector('h3')?.textContent.toLowerCase() || '';
                return nameA.localeCompare(nameB);
                
            default:
                return 0; // Keep original order
        }
    });
    
    // Re-append sorted products to grid
    productCards.forEach(card => {
        productsGrid.appendChild(card);
    });
    
    console.log(`Products in ${category} section sorted successfully`);
}

// Setup sort dropdown
function setupSort() {
    const sortSelect = document.getElementById('sort-by');
    if (!sortSelect) {
        console.error('Sort select not found!');
        return;
    }
    
    console.log('Setting up sort dropdown...');
    
    sortSelect.addEventListener('change', function() {
        const sortValue = this.value;
        console.log('Sort changed to:', sortValue);
        
        // Get active section
        const activeNav = document.querySelector('.nav-btn.active');
        if (activeNav) {
            const activeFilter = activeNav.getAttribute('data-filter');
            sortProductsInSection(activeFilter, sortValue);
        }
    });
}

// Setup cart buttons (same as before)
function setupCartButtons() {
    console.log('Setting up cart buttons...');
    
    // Featured products cart buttons
    const featuredButtons = document.querySelectorAll('.add-featured-cart');
    console.log('Featured buttons:', featuredButtons.length);
    
    featuredButtons.forEach(button => {
        button.addEventListener('click', function(event) {
            event.preventDefault();
            event.stopPropagation();
            
            console.log('Featured product button clicked');
            
            const productName = this.getAttribute('data-product') || 
                               this.closest('.featured-product-card')?.querySelector('h3')?.textContent || 
                               'Unknown Product';
            const productPrice = this.getAttribute('data-price') || '0';
            const productImage = this.getAttribute('data-image') || '';
            
            addToCart({
                id: Date.now(), // Generate unique ID
                name: productName,
                price: parseFloat(productPrice),
                image: productImage,
                quantity: 1
            });
            
            // Button feedback
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check"></i> Added!';
            this.classList.add('added');
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.classList.remove('added');
            }, 2000);
        });
    });
    
    // Main products cart buttons
    document.addEventListener('click', function(event) {
        const addButton = event.target.closest('.add-to-cart-btn');
        if (!addButton) return;
        
        event.preventDefault();
        event.stopPropagation();
        
        console.log('Product cart button clicked');
        
        const productId = addButton.getAttribute('data-id') || Date.now();
        const productName = addButton.getAttribute('data-name') || 
                           addButton.closest('.product-card')?.querySelector('h3')?.textContent || 
                           'Unknown Product';
        const productPrice = addButton.getAttribute('data-price') || '0';
        const productImage = addButton.getAttribute('data-image') || '';
        
        addToCart({
            id: productId,
            name: productName,
            price: parseFloat(productPrice),
            image: productImage,
            quantity: 1
        });
        
        // Button animation
        addButton.classList.add('cart-added');
        const icon = addButton.querySelector('i');
        if (icon) {
            icon.className = 'fas fa-check';
        }
        
        setTimeout(() => {
            addButton.classList.remove('cart-added');
            if (icon) {
                icon.className = 'fas fa-plus';
            }
        }, 2000);
    });
}

// Add item to cart
function addToCart(product) {
    console.log('Adding to cart:', product);
    
    // Get current cart from localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if product already exists in cart
    const existingItemIndex = cart.findIndex(item => item.id == product.id);
    
    if (existingItemIndex > -1) {
        // Update quantity if item exists
        cart[existingItemIndex].quantity += 1;
    } else {
        // Add new item
        cart.push(product);
    }
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart count display
    updateCartCount();
    
    // Show notification
    showNotification(`Added ${product.name} to cart!`, 'success');
    
    // Animate cart icon
    animateCartIcon();
}

// Update cart count display
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    
    const cartCounts = document.querySelectorAll('.cart-count');
    cartCounts.forEach(countEl => {
        countEl.textContent = totalItems;
    });
    
    console.log('Cart updated. Total items:', totalItems);
}

// Initialize cart count on page load
function initializeCartCount() {
    updateCartCount();
}

// Show notification
function showNotification(message, type = 'success') {
    // Remove any existing notifications
    const existingNotifications = document.querySelectorAll('.simple-notification');
    existingNotifications.forEach(notification => {
        if (notification.parentNode) {
            notification.remove();
        }
    });
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `simple-notification ${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    // Add to notification container or body
    const container = document.getElementById('notification-container') || document.body;
    container.appendChild(notification);
    
    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 3000);
    
    console.log('Notification shown:', message);
}

// Animate cart icon
function animateCartIcon() {
    const cartIcons = document.querySelectorAll('.cart-icon');
    cartIcons.forEach(icon => {
        icon.classList.add('cart-bounce');
        setTimeout(() => {
            icon.classList.remove('cart-bounce');
        }, 500);
    });
}

// Test function
window.testNavigation = function(section = 'coffee-beans') {
    console.log('=== Testing Navigation ===');
    console.log('Navigating to:', section);
    
    const navButton = document.querySelector(`.nav-btn[data-filter="${section}"]`);
    if (navButton) {
        navButton.click();
    }
};

// Debug function
window.debugSections = function() {
    console.log('=== Sections Debug Info ===');
    const sections = document.querySelectorAll('.category-section');
    console.log('Total sections:', sections.length);
    
    sections.forEach(section => {
        const id = section.id;
        const category = section.getAttribute('data-category');
        const products = section.querySelectorAll('.product-card').length;
        console.log(`Section: ${id}, Category: ${category}, Products: ${products}`);
    });
};