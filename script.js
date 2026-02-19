// ============================================
// HumBun Website - JavaScript Functionality
// ============================================

// ============================================
// Data Management
// ============================================

// Menu Items Data
const menuItems = [
    // Vegetarian Items
    {
        id: 1,
        name: "Paneer Tikka Masala",
        category: "veg",
        price: "On Request",
        description: "Creamy tomato-based curry with cottage cheese",
        icon: "🍛"
    },
    {
        id: 2,
        name: "Vegetable Biryani",
        category: "veg",
        price: "On Request",
        description: "Fragrant rice with mixed vegetables",
        icon: "🍚"
    },
    {
        id: 3,
        name: "Aloo Gobi",
        category: "veg",
        price: "On Request",
        description: "Spiced potato and cauliflower",
        icon: "🥔"
    },
    {
        id: 4,
        name: "Dal Makhani",
        category: "veg",
        price: "On Request",
        description: "Creamy lentil curry with butter",
        icon: "🍲"
    },
    
    // Non-Veg Items
    {
        id: 5,
        name: "Butter Chicken",
        category: "nonveg",
        price: "On Request",
        description: "Tender chicken in creamy tomato sauce",
        icon: "🍗"
    },
    {
        id: 6,
        name: "Tandoori Chicken",
        category: "nonveg",
        price: "On Request",
        description: "Marinated chicken cooked in tandoor",
        icon: "🍖"
    },
    {
        id: 7,
        name: "Chicken Biryani",
        category: "nonveg",
        price: "On Request",
        description: "Fragrant rice with tender chicken",
        icon: "🍚"
    },
    {
        id: 8,
        name: "Fish Curry",
        category: "nonveg",
        price: "On Request",
        description: "Fresh fish in aromatic spiced curry",
        icon: "🐟"
    },
    
    // Bakery Items
    {
        id: 9,
        name: "Croissant",
        category: "bakery",
        price: "On Request",
        description: "Buttery, flaky French pastry",
        icon: "🥐"
    },
    {
        id: 10,
        name: "Chocolate Cake",
        category: "bakery",
        price: "On Request",
        description: "Rich chocolate cake with frosting",
        icon: "🍰"
    },
    {
        id: 11,
        name: "Sourdough Bread",
        category: "bakery",
        price: "On Request",
        description: "Artisanal sourdough loaf",
        icon: "🍞"
    },
    {
        id: 12,
        name: "Brownies",
        category: "bakery",
        price: "On Request",
        description: "Fudgy chocolate brownies",
        icon: "🍫"
    },
    
    // Snacks
    {
        id: 13,
        name: "Samosa",
        category: "snacks",
        price: "On Request",
        description: "Crispy potato-filled pastry",
        icon: "🥟"
    },
    {
        id: 14,
        name: "Spring Rolls",
        category: "snacks",
        price: "On Request",
        description: "Vegetable-filled crispy rolls",
        icon: "🌯"
    },
    {
        id: 15,
        name: "Pakora",
        category: "snacks",
        price: "On Request",
        description: "Spiced vegetable fritters",
        icon: "🍢"
    },
    {
        id: 16,
        name: "Cheese Fries",
        category: "snacks",
        price: "On Request",
        description: "Crispy fries with melted cheese",
        icon: "🍟"
    }
];

// Dairy Products Data
const dairyProducts = [
    {
        id: 101,
        name: "Fresh Milk",
        price: "On Request",
        description: "1L Pure Cow Milk",
        icon: "🥛"
    },
    {
        id: 102,
        name: "Paneer",
        price: "On Request",
        description: "500g Fresh Cottage Cheese",
        icon: "🧀"
    },
    {
        id: 103,
        name: "Butter",
        price: "On Request",
        description: "250g Creamy Butter",
        icon: "🧈"
    },
    {
        id: 104,
        name: "Curd",
        price: "On Request",
        description: "500ml Fresh Yogurt",
        icon: "🥣"
    },
    {
        id: 105,
        name: "Ghee",
        price: "On Request",
        description: "250ml Pure Ghee",
        icon: "🍯"
    },
    {
        id: 106,
        name: "Cheese",
        price: "On Request",
        description: "200g Cheddar Cheese",
        icon: "🧀"
    },
    {
        id: 107,
        name: "Cream",
        price: "On Request",
        description: "200ml Fresh Cream",
        icon: "☁️"
    },
    {
        id: 108,
        name: "Flavored Milk",
        price: "On Request",
        description: "1L Chocolate/Strawberry Milk",
        icon: "🥛"
    }
];

// Cart Management
let cart = [];

// ============================================
// DOM Manipulation Functions
// ============================================

// Render Menu Items
function renderMenu(category = 'all') {
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = '';
    
    let filteredItems = menuItems;
    if (category !== 'all') {
        filteredItems = menuItems.filter(item => item.category === category);
    }
    
    filteredItems.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.innerHTML = `
            <div class="menu-item-image">${item.icon}</div>
            <div class="menu-item-content">
                <h3 class="menu-item-name">${item.name}</h3>
                <p class="menu-item-desc">${item.description}</p>
                <div class="menu-item-footer">
                    <span class="menu-item-price">${typeof item.price === "number" ? "₹" + item.price : item.price}</span>
                    <div class="quantity-selector">
                        <button onclick="decreaseQty(${item.id})">−</button>
                        <span id="qty-${item.id}">1</span>
                        <button onclick="increaseQty(${item.id})">+</button>
                    </div>
                </div>
                <button class="btn btn-primary" style="width: 100%; margin-top: 10px;" onclick="addToCart(${item.id}, '${item.name}', ${item.price})">Add to Cart</button>
            </div>
        `;
        menuGrid.appendChild(menuItem);
    });
}

// Render Dairy Products
function renderDairy() {
    const dairyGrid = document.getElementById('dairyGrid');
    dairyGrid.innerHTML = '';
    
    dairyProducts.forEach(product => {
        const dairyItem = document.createElement('div');
        dairyItem.className = 'dairy-item';
        dairyItem.innerHTML = `
            <div class="dairy-item-icon">${product.icon}</div>
            <h3 class="dairy-item-name">${product.name}</h3>
            <p class="dairy-item-desc">${product.description}</p>
            <p class="dairy-item-price">${typeof product.price === "number" ? "₹" + product.price : product.price}</p>
            <button class="btn btn-primary" onclick="addToCart(${product.id}, '${product.name}', ${product.price})">Add to Cart</button>
        `;
        dairyGrid.appendChild(dairyItem);
    });
}

// ============================================
// Menu Filtering
// ============================================

function filterMenu(category) {
    // Update active tab
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Render filtered menu
    renderMenu(category);
}

// ============================================
// Quantity Management
// ============================================

function increaseQty(itemId) {
    const qtyElement = document.getElementById(`qty-${itemId}`);
    let qty = parseInt(qtyElement.textContent);
    qtyElement.textContent = qty + 1;
}

function decreaseQty(itemId) {
    const qtyElement = document.getElementById(`qty-${itemId}`);
    let qty = parseInt(qtyElement.textContent);
    if (qty > 1) {
        qtyElement.textContent = qty - 1;
    }
}

// ============================================
// Cart Management
// ============================================

function addToCart(itemId, itemName, itemPrice) {
    const qtyElement = document.getElementById(`qty-${itemId}`);
    let quantity = 1;
    
    if (qtyElement) {
        quantity = parseInt(qtyElement.textContent);
    }
    
    // Check if item already in cart
    const existingItem = cart.find(item => item.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: itemId,
            name: itemName,
            price: itemPrice,
            quantity: quantity
        });
    }
    
    updateCartCount();
    showNotification(`${itemName} added to cart!`);
    
    // Reset quantity selector
    if (qtyElement) {
        qtyElement.textContent = '1';
    }
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartCount();
    renderCart();
}

function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #999;">Your cart is empty</p>';
        updateCartSummary();
        return;
    }
    
    cartItems.innerHTML = '';
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${typeof item.price === "number" ? "₹" + item.price : item.price} x ${item.quantity}</div>
            </div>
            <div style="display: flex; gap: 10px; align-items: center;">
                <span style="font-weight: 700; min-width: 60px; text-align: right;">₹${item.price * item.quantity}</span>
                <button onclick="removeFromCart(${item.id})" style="background: #FF6B6B; color: white; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer;">Remove</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    updateCartSummary();
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const delivery = subtotal > 0 ? 50 : 0;
    const total = subtotal + delivery;
    
    document.getElementById('subtotal').textContent = `₹${subtotal}`;
    document.getElementById('delivery').textContent = `₹${delivery}`;
    document.getElementById('total').textContent = `₹${total}`;
}

// ============================================
// Modal Management
// ============================================

function openBookingModal() {
    document.getElementById('bookingModal').style.display = 'block';
}

function closeBookingModal() {
    document.getElementById('bookingModal').style.display = 'none';
}

function openCartModal() {
    renderCart();
    document.getElementById('cartModal').style.display = 'block';
}

function closeCartModal() {
    document.getElementById('cartModal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const bookingModal = document.getElementById('bookingModal');
    const cartModal = document.getElementById('cartModal');
    
    if (event.target === bookingModal) {
        bookingModal.style.display = 'none';
    }
    if (event.target === cartModal) {
        cartModal.style.display = 'none';
    }
}

// ============================================
// Form Handling
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Booking Form
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Table booking confirmed! We will call you shortly.');
            closeBookingModal();
            bookingForm.reset();
        });
    }
    
    // Cart Icon Click
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        cartIcon.addEventListener('click', openCartModal);
    }
    
    // Render initial content
    renderMenu();
    renderDairy();
});

// ============================================
// Checkout & Payment
// ============================================

function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const delivery = 50;
    const total = subtotal + delivery;
    
    // Create order summary
    const orderSummary = cart.map(item => `${item.name} x${item.quantity} = ₹${item.price * item.quantity}`).join('\n');
    
    // Show payment processing
    showNotification('Processing your payment...');
    
    // Simulate payment gateway integration
    setTimeout(() => {
        // In production, integrate with Razorpay, Stripe, or PayU
        const orderId = 'HB' + Date.now();
        
        showNotification(`✓ Payment Successful!\nOrder ID: ${orderId}\nTotal: ₹${total}`);
        
        // Send confirmation via WhatsApp
        const whatsappMessage = `HumBun Order Confirmation\nOrder ID: ${orderId}\nTotal: ₹${total}\nDelivery Address: Samsung Building, Sector 62, Noida\nThank you for ordering!`;
        const whatsappLink = `https://wa.me/917861868686?text=${encodeURIComponent(whatsappMessage)}`;
        
        // Clear cart and close modal
        cart = [];
        updateCartCount();
        closeCartModal();
        
        // Show success message with WhatsApp option
        setTimeout(() => {
            alert(`Order Confirmed!\nOrder ID: ${orderId}\nTotal: ₹${total}\n\nYou will receive a confirmation SMS shortly.`);
        }, 1000);
    }, 2000);
}

function checkout() {
    proceedToCheckout();
}

// ============================================
// Subscription & Loyalty
// ============================================

function subscribeOffer(offerType) {
    const offerNames = {
        'milk': 'Daily Milk Subscription (₹299/month)',
        'combo': 'Combo Bundle (₹599/month)'
    };
    
    const prices = {
        'milk': 299,
        'combo': 599
    };
    
    showNotification(`${offerNames[offerType]} - Redirecting to payment...`);
    
    // Simulate payment for subscription
    setTimeout(() => {
        const subscriptionId = 'SUB' + Date.now();
        showNotification(`✓ Subscription Active!\nID: ${subscriptionId}\nAmount: ₹${prices[offerType]}/month`);
    }, 2000);
}

function joinLoyalty() {
    showNotification('Welcome to HumBun Loyalty Program! You have earned 100 points.');
}

function subscribeNewsletter() {
    const email = document.getElementById('newsletterEmail').value;
    if (email) {
        showNotification(`Newsletter subscription confirmed for ${email}`);
        document.getElementById('newsletterEmail').value = '';
    }
}

// ============================================
// Notifications
// ============================================

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #FFC107, #FFB300);
        color: #2C2C2C;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease-in-out;
        font-weight: 600;
        max-width: 400px;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ============================================
// Scroll Functions
// ============================================

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// ============================================
// Animations
// ============================================

const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// Mobile Menu Toggle
// ============================================

const hamburger = document.getElementById('hamburger');
if (hamburger) {
    hamburger.addEventListener('click', function() {
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu) {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        }
    });
}

// ============================================
// Scroll to Top Button
// ============================================

window.addEventListener('scroll', function() {
    const scrollButton = document.querySelector('.scroll-to-top');
    if (window.pageYOffset > 300) {
        if (!scrollButton) {
            const btn = document.createElement('button');
            btn.className = 'scroll-to-top';
            btn.innerHTML = '<i class="fas fa-arrow-up"></i>';
            btn.style.cssText = `
                position: fixed;
                bottom: 30px;
                right: 30px;
                background: linear-gradient(135deg, #FFC107, #FFB300);
                color: #2C2C2C;
                border: none;
                width: 50px;
                height: 50px;
                border-radius: 50%;
                cursor: pointer;
                font-size: 20px;
                z-index: 999;
                box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
                transition: all 0.3s ease;
            `;
            btn.onclick = function() {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            };
            document.body.appendChild(btn);
        }
    }
});

// ============================================
// SEO & Analytics
// ============================================

// Track page views
if (typeof gtag !== 'undefined') {
    gtag('event', 'page_view', {
        'page_title': document.title,
        'page_location': window.location.href
    });
}

// ============================================
// Utility Functions
// ============================================

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(amount);
}

// Initialize on load
window.addEventListener('load', function() {
    console.log('HumBun Website Loaded Successfully!');
    updateCartCount();
});
