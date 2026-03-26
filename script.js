// Cart management
let cart = [];

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    loadCartFromStorage();
});

// Initialize event listeners
function initializeEventListeners() {
    // Add to cart buttons
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    addToCartBtns.forEach((btn, index) => {
        btn.addEventListener('click', function() {
            addToCart(index);
        });
    });

    // Buy buttons
    const buyBtns = document.querySelectorAll('.buy-btn');
    buyBtns.forEach((btn, index) => {
        btn.addEventListener('click', function() {
            addToCart(index);
        });
    });

    // News buttons
    const newsBtns = document.querySelectorAll('.news-btn');
    newsBtns.forEach((btn) => {
        btn.addEventListener('click', function() {
            alert('Xem thêm bài viết này!');
        });
    });

    // Contact form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactFormSubmit();
        });
    }
}

// Add product to cart
function addToCart(productIndex) {
    const productCard = document.querySelectorAll('.product-card')[productIndex];
    const productName = productCard.querySelector('.product-name').textContent;
    const productPrice = productCard.querySelector('.product-price').textContent;
    
    const cartItem = {
        id: productIndex,
        name: productName,
        price: productPrice,
        quantity: 1,
        timestamp: new Date().getTime()
    };
    
    // Check if item already exists in cart
    const existingItem = cart.find(item => item.id === productIndex);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push(cartItem);
    }
    
    // Save cart to localStorage
    saveCartToStorage();
    
    // Show feedback
    showAddToCartFeedback(productCard);
    
    console.log('Product added to cart:', cartItem);
    console.log('Current cart:', cart);
}

// Show feedback when product is added
function showAddToCartFeedback(productCard) {
    const btn = productCard.querySelector('.add-to-cart-btn, .buy-btn');
    if (!btn) return;
    
    const originalText = btn.textContent;
    
    // Change button text temporarily
    btn.textContent = 'Đã thêm!';
    btn.style.backgroundColor = '#4caf50';
    
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.backgroundColor = '';
    }, 1500);
}

// Save cart to localStorage
function saveCartToStorage() {
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('shoppingCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        console.log('Cart loaded from storage:', cart);
    }
}

// Get cart total
function getCartTotal() {
    return cart.reduce((total, item) => total + item.quantity, 0);
}

// Get cart details
function getCartDetails() {
    return {
        items: cart,
        totalItems: getCartTotal(),
        lastUpdated: new Date()
    };
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    console.log('Item removed from cart');
}

// Clear entire cart
function clearCart() {
    cart = [];
    saveCartToStorage();
    console.log('Cart cleared');
}

// Update quantity
function updateQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, quantity);
        saveCartToStorage();
    }
}

// Handle contact form submission
function handleContactFormSubmit() {
    const form = document.querySelector('.contact-form');
    const name = form.querySelector('#name').value;
    const email = form.querySelector('#email').value;
    const phone = form.querySelector('#phone').value;
    const message = form.querySelector('#message').value;
    
    if (name && email && phone && message) {
        alert(`Cảm ơn ${name}! Chúng tôi sẽ liên hệ lại lại bạn sớm.\n\nEmail: ${email}\nSĐT: ${phone}`);
        form.reset();
    }
}

// Export cart functions for use in other scripts
window.cartFunctions = {
    addToCart,
    removeFromCart,
    clearCart,
    updateQuantity,
    getCartDetails,
    getCartTotal
};
