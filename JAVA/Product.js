// products.js - Simplified and Debugged
document.addEventListener('DOMContentLoaded', function() {
    console.log('Products page loaded');
    
    // Products Data
    const products = [
        {
            id: 1,
            name: "Macchiato",
            category: "drinks",
            price: 9.99,
            image: "Image/WhatsApp Image 2025-12-06 at 20.21.30_0bad6e11.jpg",
            description: "Espresso with a small amount of steamed milk",
            featured: true,
            popular: true,
            stock: 15
        },
        {
            id: 2,
            name: "White Latte",
            category: "drinks",
            price: 9.99,
            image: "Image/WhatsApp Image 2025-12-06 at 20.21.31_db75e209.jpg",
            description: "Creamy latte with white chocolate flavor",
            featured: true,
            popular: true,
            stock: 20
        },
        {
            id: 3,
            name: "Americano",
            category: "drinks",
            price: 9.99,
            image: "Image/WhatsApp Image 2025-12-06 at 20.21.31_e95bd6b9.jpg",
            description: "Espresso diluted with hot water",
            featured: true,
            popular: true,
            stock: 25
        },
        {
            id: 4,
            name: "Cappuccino",
            category: "drinks",
            price: 9.99,
            image: "Image/WhatsApp Image 2025-12-06 at 20.21.31_41acd241.jpg",
            description: "Equal parts espresso, steamed milk, and foam",
            featured: true,
            popular: true,
            stock: 18
        },
        {
            id: 5,
            name: "Ethiopian Yirgacheffe",
            category: "beans",
            price: 24.99,
            image: "https://images.unsplash.com/photo-1587734195503-904137cec4a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            description: "Bright and floral with notes of bergamot and lemon",
            featured: false,
            popular: true,
            stock: 12
        },
        {
            id: 6,
            name: "Colombian Supremo",
            category: "beans",
            price: 19.99,
            image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            description: "Rich and nutty with hints of caramel and chocolate",
            featured: false,
            popular: true,
            stock: 15
        },
        {
            id: 7,
            name: "Croissant",
            category: "pastries",
            price: 3.99,
            image: "https://images.unsplash.com/photo-1555507036-ab794f27d2e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            description: "Buttery, flaky French pastry",
            featured: false,
            popular: true,
            stock: 30
        },
        {
            id: 8,
            name: "Blueberry Muffin",
            category: "pastries",
            price: 2.99,
            image: "https://images.unsplash.com/photo-1576866209830-589e1bfbaa4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
            description: "Fresh muffin bursting with blueberries",
            featured: false,
            popular: true,
            stock: 25
        }
    ];

    // Cart State
    let cart = JSON.parse(localStorage.getItem('abatok-coffee-cart')) || [];
    let cartCount = cart.reduce((total, item) => total + item.quantity, 0);

    // DOM Elements
    const productsContainer = document.getElementById('products-container');
    const cartCountElement = document.querySelector('.cart-count');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const sortSelect = document.getElementById('sort-by');

    console.log('DOM Elements found:', {
        productsContainer: !!productsContainer,
        cartCountElement: !!cartCountElement,
        filterButtons: filterButtons.length,
        sortSelect: !!sortSelect
    });

    // Initialize Page
    initPage();

    // ====== NOTIFICATION SYSTEM ======
    function showNotification(type, title, message, options = {}) {
        console.log('Showing notification:', { type, title, message });
        
        // Remove existing notification
        const existingNotification = document.querySelector('.cart-notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification
        const notification = document.createElement('div');
        notification.className = `cart-notification ${type}`;
        
        // Set icon based on type
        let icon = 'fa-info-circle';
        if (type === 'success') icon = 'fa-check-circle';
        if (type === 'error') icon = 'fa-times-circle';
        
        notification.innerHTML = `
            <div class="notification-icon">
                <i class="fas ${icon}"></i>
            </div>
            <div class="notification-content">
                <div class="notification-title">${title}</div>
                <div class="notification-message">${message}</div>
                ${options.actions ? `
                    <div class="quick-actions">
                        <button class="quick-action-btn view-cart">View Cart</button>
                        <button class="quick-action-btn continue">Continue Shopping</button>
                    </div>
                ` : ''}
            </div>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
            <div class="notification-progress"></div>
        `;

        document.body.appendChild(notification);

        // Show notification
        setTimeout(() => notification.classList.add('show'), 10);

        // Auto hide after 5 seconds
        const autoHide = setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 5000);

        // Close button functionality
        notification.querySelector('.notification-close').addEventListener('click', function() {
            clearTimeout(autoHide);
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        });

        // View cart button
        const viewCartBtn = notification.querySelector('.view-cart');
        if (viewCartBtn) {
            viewCartBtn.addEventListener('click', function() {
                window.location.href = 'cart.html';
            });
        }

        // Continue shopping button
        const continueBtn = notification.querySelector('.continue');
        if (continueBtn) {
            continueBtn.addEventListener('click', function() {
                clearTimeout(autoHide);
                notification.classList.remove('show');
                setTimeout(() => notification.remove(), 300);
            });
        }
    }

    // ====== CART FUNCTIONS ======
    function updateCartCount() {
        cartCount = cart.reduce((total, item) => total + item.quantity, 0);
        if (cartCountElement) {
            cartCountElement.textContent = cartCount;
        }
        localStorage.setItem('abatok-coffee-cart', JSON.stringify(cart));
        
        // Animate cart icon
        if (cartCountElement) {
            cartCountElement.parentElement.classList.add('cart-bounce');
            setTimeout(() => cartCountElement.parentElement.classList.remove('cart-bounce'), 500);
        }
    }

    function addToCart(productId, quantity = 1) {
        console.log('Adding to cart:', productId, quantity);
        
        const product = products.find(p => p.id === productId);
        if (!product) {
            console.error('Product not found:', productId);
            showNotification('error', 'Error', 'Product not found!');
            return false;
        }

        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            if (existingItem.quantity + quantity > product.stock) {
                showNotification('error', 'Stock Limit', `Only ${product.stock - existingItem.quantity} more available!`);
                return false;
            }
            existingItem.quantity += quantity;
            showNotification('success', 'Updated!', 
                `Added ${quantity} more ${product.name}(s) to cart. Total: ${existingItem.quantity}`, {
                actions: true
            });
        } else {
            if (quantity > product.stock) {
                showNotification('error', 'Out of Stock', `Only ${product.stock} available!`);
                return false;
            }
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                category: product.category,
                quantity: quantity
            });
            showNotification('success', 'Added to Cart!', 
                `${product.name} has been added to your cart.`, {
                actions: true
            });
        }
        
        updateCartCount();
        updateProductCardUI(productId);
        return true;
    }

    function removeFromCart(productId, quantity = 1) {
        console.log('Removing from cart:', productId, quantity);
        
        const product = products.find(p => p.id === productId);
        const existingItemIndex = cart.findIndex(item => item.id === productId);
        
        if (existingItemIndex === -1) {
            showNotification('error', 'Error', 'Item not found in cart!');
            return false;
        }
        
        const existingItem = cart[existingItemIndex];
        
        if (existingItem.quantity > quantity) {
            existingItem.quantity -= quantity;
            showNotification('info', 'Updated!', 
                `Removed ${quantity} ${product.name}(s) from cart. ${existingItem.quantity} remaining.`);
        } else {
            cart.splice(existingItemIndex, 1);
            showNotification('info', 'Removed!', 
                `${product.name} has been removed from your cart.`);
        }
        
        updateCartCount();
        updateProductCardUI(productId);
        return true;
    }

    function updateProductCardUI(productId) {
        const product = products.find(p => p.id === productId);
        const cartItem = cart.find(item => item.id === productId);
        const inCart = cartItem ? cartItem.quantity : 0;
        const available = product.stock - inCart;
        
        // Update product card in grid
        const productCard = document.querySelector(`.product-card[data-id="${productId}"]`);
        if (productCard) {
            // Update quantity display
            const quantityDisplay = productCard.querySelector('.quantity-display');
            if (quantityDisplay) {
                quantityDisplay.textContent = inCart;
            }
            
            // Update add to cart button
            const addBtn = productCard.querySelector('.add-to-cart-btn');
            if (addBtn) {
                if (inCart > 0) {
                    addBtn.classList.add('cart-added');
                    addBtn.innerHTML = `<span>${inCart}</span>`;
                    addBtn.title = `${inCart} in cart - Click to add more`;
                } else {
                    addBtn.classList.remove('cart-added');
                    addBtn.innerHTML = `<i class="fas fa-plus"></i>`;
                    addBtn.title = 'Add to cart';
                }
                
                // Update stock status
                if (available <= 0) {
                    addBtn.disabled = true;
                    addBtn.innerHTML = '<i class="fas fa-times"></i>';
                    addBtn.title = 'Out of stock';
                } else {
                    addBtn.disabled = false;
                }
            }
            
            // Update stock display
            const stockCount = productCard.querySelector('.stock-count');
            if (stockCount) {
                stockCount.textContent = `${available} available`;
            }
        }
    }

    // ====== PRODUCT RENDERING ======
    function renderProducts(filter = 'all', sort = 'default') {
        console.log('Rendering products:', filter, sort);
        
        if (!productsContainer) {
            console.error('Products container not found!');
            return;
        }
        
        // Filter products
        let filteredProducts = filter === 'all' 
            ? [...products] 
            : products.filter(p => p.category === filter);
        
        // Sort products
        switch(sort) {
            case 'price-low':
                filteredProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filteredProducts.sort((a, b) => b.price - a.price);
                break;
            case 'name':
                filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'popular':
                filteredProducts.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));
                break;
        }
        
        // Clear container
        productsContainer.innerHTML = '';
        
        // Render products
        filteredProducts.forEach(product => {
            const cartItem = cart.find(item => item.id === product.id);
            const inCart = cartItem ? cartItem.quantity : 0;
            const available = product.stock - inCart;
            
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.dataset.category = product.category;
            productCard.dataset.id = product.id;
            
            productCard.innerHTML = `
                ${product.popular ? '<span class="product-badge">Popular</span>' : ''}
                ${product.featured ? '<span class="product-badge featured-badge">Featured</span>' : ''}
                ${available <= 3 && available > 0 ? '<span class="product-badge stock-badge">Low Stock</span>' : ''}
                ${available <= 0 ? '<span class="product-badge out-of-stock">Out of Stock</span>' : ''}
                
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                    <div class="image-overlay">
                        <button class="quick-view-btn" data-product-id="${product.id}">
                            <i class="fas fa-eye"></i> Quick View
                        </button>
                    </div>
                </div>
                
                <div class="product-content">
                    <div class="product-category">${product.category.toUpperCase()}</div>
                    <h3>${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    
                    <div class="product-stock">
                        <i class="fas fa-box"></i> 
                        <span class="stock-count">${available} available</span>
                    </div>
                    
                    <div class="product-footer">
                        <div class="product-price">
                            $${product.price.toFixed(2)}
                            ${product.category === 'beans' ? '<span>/ 12oz</span>' : ''}
                        </div>
                        
                        <div class="quantity-controls">
                            <button class="quantity-btn minus-btn" data-product-id="${product.id}">
                                <i class="fas fa-minus"></i>
                            </button>
                            <span class="quantity-display">${inCart}</span>
                            <button class="quantity-btn plus-btn" data-product-id="${product.id}">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                        
                        <button class="add-to-cart-btn ${inCart > 0 ? 'cart-added' : ''}" 
                                data-product-id="${product.id}"
                                ${available <= 0 ? 'disabled' : ''}
                                title="${available <= 0 ? 'Out of stock' : inCart ? `${inCart} in cart` : 'Add to cart'}">
                            ${inCart > 0 ? `<span>${inCart}</span>` : '<i class="fas fa-plus"></i>'}
                        </button>
                    </div>
                </div>
            `;
            
            productsContainer.appendChild(productCard);
        });
        
        // Add event listeners
        attachProductEvents();
    }

    // ====== EVENT HANDLERS ======
    function attachProductEvents() {
        console.log('Attaching product events');
        
        // Add to cart buttons
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                const productId = parseInt(this.dataset.productId);
                console.log('Add to cart clicked:', productId);
                addToCart(productId, 1);
            });
        });
        
        // Quantity plus buttons
        document.querySelectorAll('.plus-btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const productId = parseInt(this.dataset.productId);
                console.log('Plus clicked:', productId);
                addToCart(productId, 1);
            });
        });
        
        // Quantity minus buttons
        document.querySelectorAll('.minus-btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                const productId = parseInt(this.dataset.productId);
                console.log('Minus clicked:', productId);
                removeFromCart(productId, 1);
            });
        });
        
        // Quick view buttons
        document.querySelectorAll('.quick-view-btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const productId = parseInt(this.dataset.productId);
                console.log('Quick view clicked:', productId);
                // Quick view functionality can be added later
                showNotification('info', 'Quick View', 'Quick view feature coming soon!');
            });
        });
    }

    // ====== FEATURED PRODUCTS HANDLING ======
    function handleFeaturedProducts() {
        console.log('Setting up featured products');
        
        document.querySelectorAll('.add-featured-cart').forEach(btn => {
            btn.addEventListener('click', function() {
                const productName = this.dataset.product;
                const price = parseFloat(this.dataset.price);
                const image = this.dataset.image;
                
                console.log('Featured product clicked:', productName);
                
                // Find if product exists in main products
                const existingProduct = products.find(p => p.name === productName);
                
                if (existingProduct) {
                    // Use existing product
                    addToCart(existingProduct.id, 1);
                } else {
                    // Create temporary product for featured items
                    const tempId = Date.now();
                    const existingItem = cart.find(item => item.name === productName);
                    
                    if (existingItem) {
                        existingItem.quantity += 1;
                        showNotification('success', 'Updated!', 
                            `Added 1 more ${productName} to cart. Total: ${existingItem.quantity}`, {
                            actions: true
                        });
                    } else {
                        cart.push({
                            id: tempId,
                            name: productName,
                            price: price,
                            image: image,
                            category: 'drinks',
                            quantity: 1
                        });
                        showNotification('success', 'Added to Cart!', 
                            `${productName} has been added to your cart.`, {
                            actions: true
                        });
                    }
                    
                    updateCartCount();
                }
                
                // Button feedback animation
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fas fa-check"></i> Added!';
                this.classList.add('added');
                
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.classList.remove('added');
                }, 2000);
            });
        });
    }

    // ====== FILTER SYSTEM ======
    function initFilters() {
        console.log('Initializing filters');
        
        // Filter buttons
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                console.log('Filter clicked:', this.dataset.filter);
                
                // Update active state
                filterButtons.forEach(btn => {
                    btn.classList.remove('active');
                });
                this.classList.add('active');
                
                // Filter products
                const filter = this.dataset.filter;
                const sort = sortSelect.value;
                renderProducts(filter, sort);
            });
        });
        
        // Sort functionality
        if (sortSelect) {
            sortSelect.addEventListener('change', function() {
                console.log('Sort changed:', this.value);
                const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
                renderProducts(activeFilter, this.value);
            });
        }
        
        // Category cards filter
        document.querySelectorAll('.category-card .btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const filter = this.dataset.filter;
                console.log('Category filter clicked:', filter);
                
                // Update active filter button
                filterButtons.forEach(button => {
                    button.classList.remove('active');
                    if (button.dataset.filter === filter) {
                        button.classList.add('active');
                    }
                });
                
                // Render products
                renderProducts(filter, sortSelect.value);
                
                // Scroll to products
                if (productsContainer) {
                    productsContainer.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // ====== INITIALIZATION ======
    function initPage() {
        console.log('Initializing page');
        
        // Update cart count
        updateCartCount();
        
        // Initialize products
        renderProducts();
        
        // Initialize featured products
        handleFeaturedProducts();
        
        // Initialize filters
        initFilters();
        
        console.log('Page initialization complete');
    }

    // ====== DEBUGGING HELPERS ======
    window.debugCart = function() {
        console.log('Current cart:', cart);
        console.log('Cart count:', cartCount);
        console.log('Local storage:', localStorage.getItem('abatok-coffee-cart'));
    };

    window.clearCart = function() {
        cart = [];
        localStorage.removeItem('abatok-coffee-cart');
        updateCartCount();
        renderProducts();
        showNotification('info', 'Cart Cleared', 'Your cart has been cleared.');
    };
});