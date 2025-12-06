// Home Page JavaScript
document.addEventListener('DOMContentLoaded', function () {
    // Display featured products
    displayFeaturedProducts();

    // Setup testimonials slider
    setupTestimonialsSlider();

    // Setup newsletter form
    setupNewsletterForm();

    // Setup map interaction
    setupMapInteraction();

    // Add animation to product cards
    animateProductCards();
});

// Display featured products on home page
function displayFeaturedProducts() {
    const featuredProductsContainer = document.getElementById('featured-products');
    if (!featuredProductsContainer) return;

    let productsHTML = '';
    featuredProducts.forEach((product, index) => {
        productsHTML += `
            <div class="product-card" style="--index: ${index}">
                <div class="product-img">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                    <button class="btn add-to-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        `;
    });

    featuredProductsContainer.innerHTML = productsHTML;
}

// Setup testimonials slider
function setupTestimonialsSlider() {
    const track = document.getElementById('testimonials-track');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dots = document.querySelectorAll('.dot');

    if (!track) return;

    let currentIndex = 0;
    const totalSlides = track.children.length;

    // Function to update slider position
    function updateSlider() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;

        // Update active dot
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }

    // Next button click
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % totalSlides;
            updateSlider();
        });
    }

    // Previous button click
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
            updateSlider();
        });
    }

    // Dot click
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentIndex = index;
            updateSlider();
        });
    });

    // Auto slide every 5 seconds
    setInterval(() => {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateSlider();
    }, 5000);
}

// Setup newsletter form
function setupNewsletterForm() {
    const newsletterForm = document.getElementById('newsletter-form');
    if (!newsletterForm) return;

    newsletterForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const email = this.querySelector('input[type="email"]').value;

        // In a real app, you would send this to a server
        showNotification('Thank you for subscribing to our newsletter!', 'success');

        // Reset form
        this.reset();

        // Animation for the button
        const submitBtn = this.querySelector('button');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
        submitBtn.style.backgroundColor = '#4CAF50';

        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.style.backgroundColor = '';
        }, 2000);
    });
}

// Setup map interaction
function setupMapInteraction() {
    const getDirectionsBtn = document.querySelector('.get-directions');
    if (!getDirectionsBtn) return;

    getDirectionsBtn.addEventListener('click', function (e) {
        e.preventDefault();

        // In a real app, this would open Google Maps with the location
        showNotification('Opening directions to A.BATOOK Coffee Shop...', 'success');

        // Simulate opening directions
        setTimeout(() => {
            window.open('https://www.google.com/maps/search/?api=1&query=Coffee+Shop', '_blank');
        }, 1000);
    });
}

// Animate product cards when they come into view
function animateProductCards() {
    const productCards = document.querySelectorAll('.product-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, { threshold: 0.1 });

    productCards.forEach(card => {
        observer.observe(card);
    });
}