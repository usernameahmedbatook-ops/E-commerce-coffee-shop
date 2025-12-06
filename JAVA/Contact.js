// Contact Page JavaScript
document.addEventListener('DOMContentLoaded', function () {
    // Setup contact form
    setupContactForm();

    // Setup FAQ accordion
    setupFAQ();

    // Setup interactive map buttons
    setupMapInteractions();

    // Setup social media links
    setupSocialLinks();

    // Setup modal
    setupModal();
});

// Setup contact form
function setupContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;

    // Real-time validation
    setupFormValidation();

    // Form submission
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Validate form
        if (!validateContactForm()) {
            return;
        }

        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        const newsletterOptin = formData.get('newsletter-optin') === 'on';

        // Show loading state
        const submitBtn = this.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            // In a real app, you would send this data to a server
            console.log('Contact form submitted:', { name, email, subject, message, newsletterOptin });

            // Show success message
            showContactSuccess();

            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;

            // Reset form
            contactForm.reset();

            // If user opted in for newsletter
            if (newsletterOptin) {
                // In a real app, you would add to newsletter list
                showNotification('You have been subscribed to our newsletter!', 'success');
            }
        }, 1500);
    });
}

// Setup form validation
function setupFormValidation() {
    const formFields = document.querySelectorAll('#contact-form input, #contact-form textarea');

    formFields.forEach(field => {
        field.addEventListener('blur', function () {
            validateContactField(this);
        });

        field.addEventListener('input', function () {
            clearFieldError(this);
        });
    });
}

// Validate a single contact form field
function validateContactField(field) {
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

// Validate entire contact form
function validateContactForm() {
    let isValid = true;

    const requiredFields = document.querySelectorAll('#contact-form [required]');
    requiredFields.forEach(field => {
        if (!validateContactField(field)) {
            isValid = false;

            // Scroll to first error
            if (isValid === false) {
                field.scrollIntoView({ behavior: 'smooth', block: 'center' });
                field.focus();
            }
        }
    });

    return isValid;
}

// Show contact success modal
function showContactSuccess() {
    const modal = document.getElementById('contact-success');
    if (!modal) return;

    modal.style.display = 'flex';

    // Close modal when clicking the X
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    // Close modal when clicking OK button
    const okBtn = modal.querySelector('.close-modal');
    if (okBtn) {
        okBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Setup FAQ accordion
function setupFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle current item
            item.classList.toggle('active');
        });
    });
}

// Setup map interactions
function setupMapInteractions() {
    // Get directions button
    const getDirectionsBtn = document.querySelector('.get-directions');
    if (getDirectionsBtn) {
        getDirectionsBtn.addEventListener('click', function (e) {
            e.preventDefault();
            showNotification('Opening directions to A.BATOOK Coffee Shop...', 'success');
            setTimeout(() => {
                window.open('https://www.google.com/maps/search/?api=1&query=Coffee+Shop+Cairo', '_blank');
            }, 1000);
        });
    }

    // Send email button
    const sendEmailBtn = document.querySelector('.send-email');
    if (sendEmailBtn) {
        sendEmailBtn.addEventListener('click', function (e) {
            e.preventDefault();
            window.location.href = 'mailto:ahmedbatook@gmail.com?subject=Inquiry%20from%20A.BATOOK%20Coffee%20Shop%20Website';
        });
    }

    // View on map button
    const viewMapBtn = document.querySelector('.view-map');
    if (viewMapBtn) {
        viewMapBtn.addEventListener('click', function (e) {
            e.preventDefault();
            showNotification('Opening map location...', 'success');
            setTimeout(() => {
                window.open('https://www.google.com/maps/place/Cairo,+Egypt', '_blank');
            }, 1000);
        });
    }

    // Save location button
    const saveLocationBtn = document.querySelector('.save-location');
    if (saveLocationBtn) {
        saveLocationBtn.addEventListener('click', function (e) {
            e.preventDefault();

            // In a real app, this would save to localStorage or backend
            const locationData = {
                name: 'A.BATOOK Coffee Shop',
                address: '123 Coffee Street, Downtown, Cairo',
                phone: '+20 115 691 1917',
                hours: 'Mon-Sun: 6:00 AM - 10:00 PM'
            };

            localStorage.setItem('savedLocation', JSON.stringify(locationData));
            showNotification('Location saved to favorites!', 'success');

            // Change button text temporarily
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check"></i> Saved!';
            this.style.backgroundColor = '#4CAF50';

            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.backgroundColor = '';
            }, 2000);
        });
    }
}

// Setup social links
function setupSocialLinks() {
    const socialLinks = document.querySelectorAll('.social-card');

    socialLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            let url = '#';
            let platform = '';

            if (this.classList.contains('facebook')) {
                url = 'https://facebook.com/abatookcoffee';
                platform = 'Facebook';
            } else if (this.classList.contains('instagram')) {
                url = 'https://instagram.com/abatookcoffee';
                platform = 'Instagram';
            } else if (this.classList.contains('twitter')) {
                url = 'https://twitter.com/abatookcoffee';
                platform = 'Twitter';
            } else if (this.classList.contains('tiktok')) {
                url = 'https://tiktok.com/@abatookcoffee';
                platform = 'TikTok';
            }

            showNotification(`Opening ${platform}...`, 'success');
            setTimeout(() => {
                window.open(url, '_blank');
            }, 1000);
        });
    });
}

// Setup modal
function setupModal() {
    const modal = document.getElementById('contact-success');
    if (!modal) return;

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}