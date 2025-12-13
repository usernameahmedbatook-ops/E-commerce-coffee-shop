// cart.js - SIMPLIFIED WORKING VERSION
document.addEventListener('DOMContentLoaded', function() {
    console.log('Cart page loaded');
    
    // Display cart items
    displayCartItems();
    
    // Setup event listeners
    setupEventListeners();
    
    // Update cart count
    if (window.updateCartCount) {
        updateCartCount();
    }
});

// Display cart items
function displayCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    if (!cartItemsContainer) {
        console.error('Cart items container not found!');
        return;
    }
    
    // Get cart
    const cart = window.getCart ? getCart() : JSON.parse(localStorage.getItem('cart')) || [];
    
    console.log('Displaying cart items:', cart.length);
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Add some delicious coffee or pastries to get started!</p>
                <a href="products.html" class="btn">Browse Products</a>
            </div>
        `;
        updateCartTotals();
        return;
    }
    
    let html = '';
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        html += `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-img">
                    <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/100?text=Coffee'">
                </div>
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>Premium quality • Fresh ingredients</p>
                </div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="quantity-controls">
                    <button class="quantity-btn minus" data-id="${item.id}" data-quantity="${item.quantity - 1}">-</button>
                    <span class="quantity-display">${item.quantity}</span>
                    <button class="quantity-btn plus" data-id="${item.id}" data-quantity="${item.quantity + 1}">+</button>
                </div>
                <div class="cart-item-total">$${itemTotal.toFixed(2)}</div>
                <button class="remove-item" data-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });
    
    cartItemsContainer.innerHTML = html;
    updateCartTotals();
    
    // Add event listeners to quantity buttons
    setupQuantityButtons();
}

// Setup quantity buttons
function setupQuantityButtons() {
    // Minus buttons
    document.querySelectorAll('.quantity-btn.minus').forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-id');
            updateQuantity(productId, -1);
        });
    });
    
    // Plus buttons
    document.querySelectorAll('.quantity-btn.plus').forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-id');
            updateQuantity(productId, 1);
        });
    });
    
    // Remove buttons
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-id');
            removeItem(productId);
        });
    });
}

// Update quantity
function updateQuantity(productId, change) {
    console.log('Updating quantity:', productId, change);
    
    const cart = window.getCart ? getCart() : JSON.parse(localStorage.getItem('cart')) || [];
    const itemIndex = cart.findIndex(item => item.id == productId);
    
    if (itemIndex !== -1) {
        cart[itemIndex].quantity += change;
        
        if (cart[itemIndex].quantity < 1) {
            cart.splice(itemIndex, 1);
        }
        
        // Save cart
        if (window.saveCart) {
            saveCart(cart);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
        }
        
        // Update display
        displayCartItems();
        
        // Update cart count
        if (window.updateCartCount) {
            updateCartCount();
        }
    }
}

// Remove item
function removeItem(productId) {
    console.log('Removing item:', productId);
    
    const cart = window.getCart ? getCart() : JSON.parse(localStorage.getItem('cart')) || [];
    const newCart = cart.filter(item => item.id != productId);
    
    // Save cart
    if (window.saveCart) {
        saveCart(newCart);
    } else {
        localStorage.setItem('cart', JSON.stringify(newCart));
    }
    
    // Update display
    displayCartItems();
    
    // Update cart count
    if (window.updateCartCount) {
        updateCartCount();
    }
    
    // Show notification
    if (window.showNotification) {
        showNotification('Item removed from cart', 'info');
    }
}

// Update cart totals
function updateCartTotals() {
    const cart = window.getCart ? getCart() : JSON.parse(localStorage.getItem('cart')) || [];
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 5.00;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    // Update display
    const subtotalEl = document.getElementById('cart-subtotal');
    const shippingEl = document.getElementById('cart-shipping');
    const taxEl = document.getElementById('cart-tax');
    const totalEl = document.getElementById('cart-total');
    
    if (subtotalEl) subtotalEl.textContent = subtotal.toFixed(2);
    if (shippingEl) shippingEl.textContent = shipping.toFixed(2);
    if (taxEl) taxEl.textContent = tax.toFixed(2);
    if (totalEl) totalEl.textContent = total.toFixed(2);
}

// Setup event listeners
function setupEventListeners() {
    // Clear cart button
    const clearCartBtn = document.getElementById('clear-cart');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to clear your cart?')) {
                localStorage.removeItem('cart');
                displayCartItems();
                
                if (window.updateCartCount) {
                    updateCartCount();
                }
                
                if (window.showNotification) {
                    showNotification('Cart cleared', 'info');
                }
            }
        });
    }
    
    // Promo code
    const applyPromoBtn = document.getElementById('apply-promo');
    if (applyPromoBtn) {
        applyPromoBtn.addEventListener('click', function() {
            const promoInput = document.getElementById('promo-code');
            const promoCode = promoInput.value.trim().toUpperCase();
            
            if (promoCode === 'BATOOK10') {
                // Calculate 10% discount
                const cart = window.getCart ? getCart() : JSON.parse(localStorage.getItem('cart')) || [];
                const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
                const discount = subtotal * 0.10;
                
                // Update UI
                document.getElementById('cart-discount').textContent = discount.toFixed(2);
                
                // Update total
                const shipping = subtotal > 50 ? 0 : 5.00;
                const tax = subtotal * 0.08;
                const total = subtotal + shipping + tax - discount;
                document.getElementById('cart-total').textContent = total.toFixed(2);
                
                // Show message
                alert('Promo code applied! You saved $' + discount.toFixed(2));
                
                // Disable promo field
                promoInput.disabled = true;
                this.disabled = true;
                this.textContent = 'Applied';
            } else {
                alert('Invalid promo code. Try "BATOOK10" for 10% off!');
                promoInput.focus();
            }
        });
    }
}