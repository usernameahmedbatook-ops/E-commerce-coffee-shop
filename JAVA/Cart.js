// Cart Page JavaScript
document.addEventListener('DOMContentLoaded', function () {
    // Display cart items
    displayCartItems();

    // Display recommended products
    displayRecommendedProducts();

    // Setup cart functionality
    setupCartFunctionality();

    // Setup promo code functionality
    setupPromoCode();

    // Setup modal
    setupModal();
});

// Display cart items
function displayCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    if (!cartItemsContainer) return;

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

    let itemsHTML = '';
    cart.forEach((item, index) => {
        itemsHTML += `
            <div class="cart-item" style="animation-delay: ${index * 0.1}s">
                <div class="cart-item-img">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>Freshly roasted • Premium quality</p>
                </div>
                <div class="cart-item-price">
                    $${item.price.toFixed(2)}
                </div>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span class="quantity-display">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <div class="cart-item-total">
                    $${(item.price * item.quantity).toFixed(2)}
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });

    cartItemsContainer.innerHTML = itemsHTML;
    updateCartTotals();
}

// Update cart totals
function updateCartTotals() {
    const subtotal = calculateCartTotal();
    const tax = (parseFloat(subtotal) * 0.08).toFixed(2);
    const shipping = parseFloat(subtotal) > 50 ? 0 : 5.00;
    const discount = parseFloat(localStorage.getItem('cartDiscount') || 0);
    const total = (parseFloat(subtotal) + parseFloat(tax) + shipping - discount).toFixed(2);

    // Update all displays
    document.getElementById('cart-subtotal').textContent = subtotal;
    document.getElementById('cart-tax').textContent = tax;
    document.getElementById('cart-shipping').textContent = shipping.toFixed(2);
    document.getElementById('cart-discount').textContent = discount.toFixed(2);
    document.getElementById('cart-total').textContent = total;

    // Update shipping notice
    if (parseFloat(subtotal) > 50) {
        showNotification('Congratulations! You qualify for free shipping!', 'success');
    }
}

// Display recommended products
function displayRecommendedProducts() {
    const recommendedContainer = document.getElementById('recommended-products');
    if (!recommendedContainer) return;

    // Get products not in cart
    const cartIds = cart.map(item => item.id);
    const availableProducts = products.filter(product => !cartIds.includes(product.id));
    const recommendedProducts = availableProducts.slice(0, 4);

    if (recommendedProducts.length === 0) {
        recommendedContainer.innerHTML = '<p class="text-center">No recommendations available</p>';
        return;
    }

    let productsHTML = '';
    recommendedProducts.forEach(product => {
        productsHTML += `
            <div class="product-card">
                <div class="product-img">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <h4>${product.name}</h4>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                    <button class="btn add-to-cart" onclick="addToCart(${product.id}); displayCartItems(); displayRecommendedProducts();">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        `;
    });

    recommendedContainer.innerHTML = productsHTML;
}

// Setup cart functionality
function setupCartFunctionality() {
    // Clear cart button
    const clearCartBtn = document.getElementById('clear-cart');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', function () {
            const modal = document.getElementById('empty-cart-modal');
            if (modal) {
                modal.style.display = 'flex';
            }
        });
    }

    // Checkout button
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function (e) {
            if (cart.length === 0) {
                e.preventDefault();
                showNotification('Your cart is empty. Add items before checking out.', 'warning');
            }
        });
    }
}

// Setup promo code functionality
function setupPromoCode() {
    const applyPromoBtn = document.getElementById('apply-promo');
    const promoInput = document.getElementById('promo-code');

    if (!applyPromoBtn || !promoInput) return;

    applyPromoBtn.addEventListener('click', function () {
        const promoCode = promoInput.value.trim().toUpperCase();

        if (!promoCode) {
            showNotification('Please enter a promo code', 'warning');
            return;
        }

        // Valid promo codes
        const validPromoCodes = {
            'BATOOK10': 0.10, // 10% discount
            'WELCOME15': 0.15, // 15% discount
            'FREESHIP': 'free_shipping' // Free shipping
        };

        if (validPromoCodes[promoCode]) {
            const discount = validPromoCodes[promoCode];

            if (discount === 'free_shipping') {
                // Store free shipping in localStorage
                localStorage.setItem('freeShipping', 'true');
                localStorage.setItem('cartDiscount', '0');
                showNotification('Free shipping applied!', 'success');
            } else {
                // Calculate discount amount
                const subtotal = parseFloat(calculateCartTotal());
                const discountAmount = subtotal * discount;
                localStorage.setItem('cartDiscount', discountAmount.toString());
                localStorage.setItem('freeShipping', 'false');
                showNotification(`$${discountAmount.toFixed(2)} discount applied!`, 'success');
            }

            // Save promo code
            localStorage.setItem('appliedPromo', promoCode);

            // Update totals
            updateCartTotals();

            // Disable input and button
            promoInput.disabled = true;
            applyPromoBtn.disabled = true;
            applyPromoBtn.textContent = 'Applied';
            applyPromoBtn.style.backgroundColor = '#4CAF50';

        } else {
            showNotification('Invalid promo code', 'warning');
            promoInput.classList.add('error');

            setTimeout(() => {
                promoInput.classList.remove('error');
            }, 2000);
        }
    });

    // Check for previously applied promo
    const appliedPromo = localStorage.getItem('appliedPromo');
    if (appliedPromo) {
        promoInput.value = appliedPromo;
        promoInput.disabled = true;
        applyPromoBtn.disabled = true;
        applyPromoBtn.textContent = 'Applied';
        applyPromoBtn.style.backgroundColor = '#4CAF50';
    }
}

// Setup modal
function setupModal() {
    const modal = document.getElementById('empty-cart-modal');
    if (!modal) return;

    // Close modal buttons
    const closeBtn = modal.querySelector('.modal-close');
    const cancelBtn = modal.querySelector('.cancel-clear');

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    // Confirm clear cart
    const confirmBtn = modal.querySelector('.confirm-clear');
    if (confirmBtn) {
        confirmBtn.addEventListener('click', () => {
            // Clear cart
            cart = [];
            updateCartCount();
            localStorage.setItem('cart', JSON.stringify(cart));

            // Clear promo codes
            localStorage.removeItem('appliedPromo');
            localStorage.removeItem('cartDiscount');
            localStorage.removeItem('freeShipping');

            // Update display
            displayCartItems();
            displayRecommendedProducts();

            // Close modal
            modal.style.display = 'none';

            // Show notification
            showNotification('Cart cleared successfully', 'success');
        });
    }

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}