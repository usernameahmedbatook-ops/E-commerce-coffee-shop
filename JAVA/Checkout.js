// Checkout Page JavaScript
document.addEventListener('DOMContentLoaded', function () {
    // Check if cart is empty
    if (cart.length === 0) {
        showEmptyCheckout();
        return;
    }

    // Display checkout items
    displayCheckoutItems();

    // Update checkout totals
    updateCheckoutTotals();

    // Setup checkout form
    setupCheckoutForm();

    // Setup payment method toggle
    setupPaymentMethodToggle();

    // Setup shipping method change
    setupShippingMethodChange();

    // Setup card number formatting
    setupCardNumberFormatting();

    // Setup expiry date formatting
    setupExpiryDateFormatting();

    // Setup modal
    setupModal();
});

// Show empty checkout state
function showEmptyCheckout() {
    const checkoutContainer = document.querySelector('.checkout-container');
    if (!checkoutContainer) return;

    checkoutContainer.innerHTML = `
        <div class="empty-checkout">
            <i class="fas fa-shopping-cart"></i>
            <h2>Your cart is empty</h2>
            <p>Add some delicious coffee or pastries before checking out!</p>
            <a href="products.html" class="btn">Browse Products</a>
        </div>
    `;
}

// Display checkout items
function displayCheckoutItems() {
    const checkoutItemsContainer = document.getElementById('checkout-items');
    if (!checkoutItemsContainer) return;

    let itemsHTML = '';
    cart.forEach((item, index) => {
        itemsHTML += `
            <div class="checkout-item" style="animation-delay: ${index * 0.1}s">
                <div class="checkout-item-img">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="checkout-item-details">
                    <h4>${item.name}</h4>
                    <p>Quantity: ${item.quantity}</p>
                </div>
                <div class="checkout-item-price">
                    $${(item.price * item.quantity).toFixed(2)}
                </div>
            </div>
        `;
    });

    checkoutItemsContainer.innerHTML = itemsHTML;
}

// Update checkout totals
function updateCheckoutTotals() {
    const subtotal = calculateCartTotal();
    const tax = (parseFloat(subtotal) * 0.08).toFixed(2);

    // Check for free shipping
    const freeShipping = localStorage.getItem('freeShipping') === 'true';
    const shippingCost = freeShipping ? 0 : 5.00;

    // Check for discount
    const discount = parseFloat(localStorage.getItem('cartDiscount') || 0);

    // Calculate total
    const total = (parseFloat(subtotal) + parseFloat(tax) + shippingCost - discount).toFixed(2);

    // Update all displays
    document.getElementById('checkout-subtotal').textContent = subtotal;
    document.getElementById('checkout-tax').textContent = tax;
    document.getElementById('checkout-shipping').textContent = shippingCost.toFixed(2);
    document.getElementById('checkout-discount').textContent = discount.toFixed(2);
    document.getElementById('checkout-total').textContent = total;
    document.getElementById('checkout-button-total').textContent = total;
    document.getElementById('order-total').textContent = total;

    // Update shipping info if free shipping is applied
    if (freeShipping) {
        const shippingInfo = document.querySelector('.shipping-info');
        if (shippingInfo) {
            const freeShippingNote = document.createElement('p');
            freeShippingNote.innerHTML = '<strong>🎉 Free Shipping Applied!</strong>';
            shippingInfo.appendChild(freeShippingNote);
        }
    }
}

// Setup checkout form
function setupCheckoutForm() {
    const checkoutForm = document.getElementById('checkout-form');
    if (!checkoutForm) return;

    // Real-time validation
    setupCheckoutFormValidation();

    // Form submission
    checkoutForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Validate form
        if (!validateCheckoutForm()) {
            return;
        }

        // Get form data
        const formData = new FormData(this);
        const orderData = {
            customer: {
                firstName: formData.get('first-name'),
                lastName: formData.get('last-name'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                address: formData.get('address'),
                city: formData.get('city'),
                zip: formData.get('zip'),
                country: formData.get('country')
            },
            shipping: formData.get('shipping'),
            payment: formData.get('payment'),
            notes: formData.get('notes'),
            saveInfo: formData.get('save-info') === 'on',
            newsletter: formData.get('newsletter') === 'on',
            items: [...cart],
            total: document.getElementById('checkout-total').textContent,
            date: new Date().toISOString()
        };

        // Show loading state
        const submitBtn = this.querySelector('.checkout-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        submitBtn.disabled = true;

        // Simulate order processing
        setTimeout(() => {
            // Process order
            processOrder(orderData);

            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// Setup checkout form validation
function setupCheckoutFormValidation() {
    const formFields = document.querySelectorAll('#checkout-form input, #checkout-form select, #checkout-form textarea');

    formFields.forEach(field => {
        field.addEventListener('blur', function () {
            validateCheckoutField(this);
        });

        field.addEventListener('input', function () {
            clearFieldError(this);
        });
    });
}

// Validate a single checkout field
function validateCheckoutField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    const errorId = field.id + '-error';
    const errorElement = document.getElementById(errorId);

    // Check if required field is empty
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    }

    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }

    // Phone validation
    if (field.id === 'phone' && value) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        const cleaned = value.replace(/\D/g, '');
        if (!phoneRegex.test(cleaned) || cleaned.length < 10) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number';
        }
    }

    // ZIP code validation
    if (field.id === 'zip' && value) {
        const zipRegex = /^\d{5}$/;
        if (!zipRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid 5-digit ZIP code';
        }
    }

    // Card number validation
    if (field.id === 'card-number' && value) {
        const cleaned = value.replace(/\s/g, '');
        if (cleaned.length < 13 || cleaned.length > 19) {
            isValid = false;
            errorMessage = 'Please enter a valid card number';
        }
    }

    // Expiry date validation
    if (field.id === 'expiry' && value) {
        const regex = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
        if (!regex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid expiry date (MM/YY)';
        } else {
            // Check if card is expired
            const [month, year] = value.split('/');
            const now = new Date();
            const currentYear = now.getFullYear() % 100;
            const currentMonth = now.getMonth() + 1;

            if (parseInt(year) < currentYear ||
                (parseInt(year) === currentYear && parseInt(month) < currentMonth)) {
                isValid = false;
                errorMessage = 'This card has expired';
            }
        }
    }

    // CVC validation
    if (field.id === 'cvc' && value) {
        const cvcRegex = /^\d{3,4}$/;
        if (!cvcRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid CVC';
        }
    }

    // Update field styling
    if (!isValid) {
        field.classList.add('error');
        if (errorElement) {
            errorElement.textContent = errorMessage;
            errorElement.style.display = 'block';
        }
    } else {
        clearFieldError(field);
    }

    return isValid;
}

// Clear field error
function clearFieldError(field) {
    field.classList.remove('error');
    const errorId = field.id + '-error';
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.style.display = 'none';
    }
}

// Validate entire checkout form
function validateCheckoutForm() {
    let isValid = true;

    const requiredFields = document.querySelectorAll('#checkout-form [required]');
    requiredFields.forEach(field => {
        if (!validateCheckoutField(field)) {
            isValid = false;

            // Scroll to first error
            if (isValid === false) {
                field.scrollIntoView({ behavior: 'smooth', block: 'center' });
                field.focus();
            }
        }
    });

    // Validate terms agreement
    const termsCheckbox = document.getElementById('terms');
    if (!termsCheckbox.checked) {
        isValid = false;
        const termsError = document.getElementById('terms-error');
        if (termsError) {
            termsError.textContent = 'You must agree to the terms and conditions';
            termsError.style.display = 'block';
        }
        termsCheckbox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    // Validate credit card details if selected
    const paymentMethod = document.querySelector('input[name="payment"]:checked');
    if (paymentMethod && paymentMethod.value === 'credit-card') {
        const cardNumber = document.getElementById('card-number');
        const expiry = document.getElementById('expiry');
        const cvc = document.getElementById('cvc');
        const cardName = document.getElementById('card-name');

        [cardNumber, expiry, cvc, cardName].forEach(field => {
            if (!validateCheckoutField(field)) {
                isValid = false;
            }
        });
    }

    return isValid;
}

// Setup payment method toggle
function setupPaymentMethodToggle() {
    const paymentMethods = document.querySelectorAll('input[name="payment"]');
    const creditCardDetails = document.getElementById('credit-card-details');

    if (!creditCardDetails) return;

    paymentMethods.forEach(method => {
        method.addEventListener('change', function () {
            if (this.value === 'credit-card') {
                creditCardDetails.style.display = 'block';
            } else {
                creditCardDetails.style.display = 'none';
            }
        });
    });
}

// Setup shipping method change
function setupShippingMethodChange() {
    const shippingOptions = document.querySelectorAll('input[name="shipping"]');

    shippingOptions.forEach(option => {
        option.addEventListener('change', function () {
            updateShippingCost(this.value);
        });
    });
}

// Update shipping cost
function updateShippingCost(shippingMethod) {
    let shippingCost = 5.00; // Standard

    if (shippingMethod === 'express') {
        shippingCost = 12.00;
    } else if (shippingMethod === 'pickup') {
        shippingCost = 0.00;
    }

    // Check for free shipping promo
    const freeShipping = localStorage.getItem('freeShipping') === 'true';
    if (freeShipping && shippingMethod !== 'pickup') {
        shippingCost = 0;
    }

    // Update shipping cost display
    document.getElementById('checkout-shipping').textContent = shippingCost.toFixed(2);

    // Update totals
    const subtotal = parseFloat(calculateCartTotal());
    const tax = (subtotal * 0.08).toFixed(2);
    const discount = parseFloat(localStorage.getItem('cartDiscount') || 0);
    const total = (subtotal + parseFloat(tax) + shippingCost - discount).toFixed(2);

    document.getElementById('checkout-total').textContent = total;
    document.getElementById('checkout-button-total').textContent = total;
    document.getElementById('order-total').textContent = total;
}

// Setup card number formatting
function setupCardNumberFormatting() {
    const cardNumberField = document.getElementById('card-number');
    if (!cardNumberField) return;

    cardNumberField.addEventListener('input', function (e) {
        let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        let formatted = '';

        for (let i = 0; i < value.length; i++) {
            if (i > 0 && i % 4 === 0) {
                formatted += ' ';
            }
            formatted += value[i];
        }

        e.target.value = formatted;
    });
}

// Setup expiry date formatting
function setupExpiryDateFormatting() {
    const expiryField = document.getElementById('expiry');
    if (!expiryField) return;

    expiryField.addEventListener('input', function (e) {
        let value = e.target.value.replace(/\D/g, '');

        if (value.length >= 2) {
            let month = value.substring(0, 2);
            if (parseInt(month) > 12) {
                month = '12';
            }
            let year = value.substring(2, 4);
            e.target.value = month + '/' + year;
        } else {
            e.target.value = value;
        }
    });
}

// Process order
function processOrder(orderData) {
    // Generate order ID
    const orderId = 'AB-' + Date.now().toString().slice(-8);

    // Calculate delivery date
    let deliveryDate;
    if (orderData.shipping === 'express') {
        deliveryDate = '1-2 business days';
    } else if (orderData.shipping === 'pickup') {
        deliveryDate = 'Ready for pickup today';
    } else {
        deliveryDate = '3-5 business days';
    }

    // Update modal with order details
    document.getElementById('order-id').textContent = orderId;
    document.getElementById('delivery-date').textContent = deliveryDate;
    document.getElementById('customer-email').textContent = orderData.customer.email;

    // Show confirmation modal
    const modal = document.getElementById('order-confirmation');
    modal.style.display = 'flex';

    // Save order to localStorage
    saveOrderToHistory(orderData, orderId);

    // Clear cart and promo codes
    clearCartAfterOrder();
}

// Save order to history
function saveOrderToHistory(orderData, orderId) {
    const order = {
        id: orderId,
        ...orderData
    };

    // Get existing orders or create empty array
    let orderHistory = JSON.parse(localStorage.getItem('orderHistory')) || [];

    // Add new order
    orderHistory.push(order);

    // Save to localStorage
    localStorage.setItem('orderHistory', JSON.stringify(orderHistory));

    // Save order ID for receipt
    localStorage.setItem('lastOrderId', orderId);
}

// Clear cart after order
function clearCartAfterOrder() {
    // Clear cart
    cart = [];
    updateCartCount();
    localStorage.setItem('cart', JSON.stringify(cart));

    // Clear promo codes
    localStorage.removeItem('appliedPromo');
    localStorage.removeItem('cartDiscount');
    localStorage.removeItem('freeShipping');
}

// Setup modal
function setupModal() {
    const modal = document.getElementById('order-confirmation');
    if (!modal) return;

    // Close modal when clicking X
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    // Print receipt button
    const printBtn = document.getElementById('print-receipt');
    if (printBtn) {
        printBtn.addEventListener('click', function (e) {
            e.preventDefault();
            printReceipt();
        });
    }

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Print receipt
function printReceipt() {
    const orderId = document.getElementById('order-id').textContent;
    const orderTotal = document.getElementById('order-total').textContent;

    const printWindow = window.open('', '_blank');
    const receiptContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Order Receipt - A.BATOOK Coffee Shop</title>
            <style>
                body { 
                    font-family: 'Poppins', Arial, sans-serif; 
                    padding: 30px; 
                    line-height: 1.6;
                    color: #3C2F2F;
                    max-width: 600px;
                    margin: 0 auto;
                }
                .receipt { 
                    border: 2px solid #8B4513;
                    border-radius: 10px;
                    padding: 30px;
                    background-color: #F9F5F0;
                }
                .header { 
                    text-align: center; 
                    margin-bottom: 30px;
                    border-bottom: 2px solid #D4A76A;
                    padding-bottom: 20px;
                }
                .header h1 { 
                    color: #8B4513; 
                    font-family: 'Playfair Display', serif;
                    margin-bottom: 10px;
                }
                .header p { 
                    margin: 5px 0;
                    color: #7D7D7D;
                }
                .order-info { 
                    margin-bottom: 25px;
                    background-color: white;
                    padding: 20px;
                    border-radius: 8px;
                    border-left: 4px solid #8B4513;
                }
                .order-info p { 
                    margin: 8px 0;
                }
                .order-info strong {
                    color: #8B4513;
                    display: inline-block;
                    width: 150px;
                }
                .items { 
                    margin: 25px 0; 
                    border-top: 2px solid #D4A76A;
                    border-bottom: 2px solid #D4A76A;
                    padding: 20px 0; 
                }
                .item { 
                    display: flex; 
                    justify-content: space-between; 
                    margin-bottom: 12px;
                    padding-bottom: 10px;
                    border-bottom: 1px dashed #D4A76A;
                }
                .item:last-child {
                    border-bottom: none;
                }
                .totals { 
                    margin-top: 25px; 
                    background-color: white;
                    padding: 20px;
                    border-radius: 8px;
                }
                .total-row { 
                    display: flex; 
                    justify-content: space-between; 
                    margin-bottom: 10px;
                    padding-bottom: 8px;
                    border-bottom: 1px solid #eee;
                }
                .total-row.final { 
                    font-weight: bold; 
                    font-size: 1.2em; 
                    margin-top: 15px;
                    padding-top: 15px;
                    border-top: 2px solid #D4A76A;
                    border-bottom: none;
                }
                .thank-you { 
                    text-align: center; 
                    margin-top: 40px; 
                    font-style: italic;
                    color: #8B4513;
                    padding-top: 20px;
                    border-top: 2px solid #D4A76A;
                }
                .coffee-icon {
                    font-size: 2em;
                    color: #8B4513;
                    margin: 0 5px;
                }
                @media print { 
                    button { display: none; } 
                    body { padding: 20px; }
                }
                .print-btn {
                    display: block;
                    width: 100%;
                    margin-top: 30px;
                    padding: 15px;
                    background-color: #8B4513;
                    color: white;
                    border: none;
                    border-radius: 5px;
                    font-size: 1.1em;
                    cursor: pointer;
                    font-family: 'Poppins', sans-serif;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                }
                .print-btn:hover {
                    background-color: #A0522D;
                }
            </style>
        </head>
        <body>
            <div class="receipt">
                <div class="header">
                    <h1>A.BATOOK Coffee Shop</h1>
                    <p>123 Coffee Street, Downtown, Cairo</p>
                    <p>+20 115 691 1917 | ahmedbatook@gmail.com</p>
                    <p><i class="coffee-icon">☕</i> Artisanal Coffee Since 2015 <i class="coffee-icon">☕</i></p>
                </div>
                
                <div class="order-info">
                    <p><strong>Order ID:</strong> ${orderId}</p>
                    <p><strong>Date:</strong> ${new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    })}</p>
                    <p><strong>Order Status:</strong> Confirmed</p>
                </div>
                
                <div class="items">
                    <h3 style="color: #8B4513; margin-bottom: 20px;">Order Details</h3>
                    ${cart.map(item => `
                        <div class="item">
                            <span>${item.name} x${item.quantity}</span>
                            <span>$${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    `).join('')}
                </div>
                
                <div class="totals">
                    <h3 style="color: #8B4513; margin-bottom: 20px;">Payment Summary</h3>
                    <div class="total-row">
                        <span>Subtotal:</span>
                        <span>$${calculateCartTotal()}</span>
                    </div>
                    <div class="total-row">
                        <span>Tax (8%):</span>
                        <span>$${(parseFloat(calculateCartTotal()) * 0.08).toFixed(2)}</span>
                    </div>
                    <div class="total-row">
                        <span>Shipping:</span>
                        <span>$${document.getElementById('checkout-shipping').textContent}</span>
                    </div>
                    <div class="total-row">
                        <span>Discount:</span>
                        <span>-$${document.getElementById('checkout-discount').textContent}</span>
                    </div>
                    <div class="total-row final">
                        <span>Total:</span>
                        <span>$${orderTotal}</span>
                    </div>
                </div>
                
                <div class="thank-you">
                    <p><strong>Thank you for your order!</strong></p>
                    <p>We hope you enjoy your coffee. Your order is being prepared with care.</p>
                    <p>Visit us again soon!</p>
                </div>
                
                <button onclick="window.print();" class="print-btn">
                    Print Receipt
                </button>
            </div>
        </body>
        </html>
    `;

    printWindow.document.write(receiptContent);
    printWindow.document.close();

    // Auto-print after a short delay
    setTimeout(() => {
        printWindow.print();
    }, 500);
}