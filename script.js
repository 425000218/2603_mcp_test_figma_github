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

    // Navigation items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            // Remove active class from all items
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add active class to clicked item
            this.classList.add('active');
            
            // Handle navigation
            const text = this.textContent.trim();
            handleNavigation(text);
        });
    });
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
    const btn = productCard.querySelector('.add-to-cart-btn');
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

// Navigation handling
function handleNavigation(navText) {
    switch(navText) {
        case 'TRANG CHỦ':
            console.log('Navigate to home');
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
            break;
        case 'SẢN PHẨM':
            console.log('Navigate to products');
            const productsSection = document.querySelector('.products-container');
            if (productsSection) {
                productsSection.scrollIntoView({ behavior: 'smooth' });
            }
            break;
        case 'TIN TỨC':
            console.log('Navigate to news');
            alert('Trang tin tức sẽ được cập nhật sớm!');
            break;
        case 'LIÊN HỆ':
            console.log('Navigate to contact');
            alert('Liên hệ: info@lachonguni.edu.vn');
            break;
        default:
            break;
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

// Export cart functions for use in other scripts
window.cartFunctions = {
    addToCart,
    removeFromCart,
    clearCart,
    updateQuantity,
    getCartDetails,
    getCartTotal
};
