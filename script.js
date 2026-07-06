// Sample books data
const booksData = [
    {
        id: 1,
        title: "الحرب والسلام",
        author: "---- -------",
        price: 85,
        rating: 4.8,
        category: "روايات",
        icon: "📖"
    },
    {
        id: 2,
        title: "مائة سنة من العزلة",
        author: "---- -------",
        price: 65,
        rating: 4.9,
        category: "روايات",
        icon: "📚"
    },
    {
        id: 3,
        title: "العادات الذرية",
        author: "---- ------ ",
        price: 55,
        rating: 4.7,
        category: "تنمية ذاتية",
        icon: "✨"
    },
    {
        id: 4,
        title: "فن الفن",
        author: " ---- -------",
        price: 45,
        rating: 4.6,
        category: "شعر",
        icon: "🎨"
    },
    {
        id: 5,
        title: "البداية والنهاية",
        author: "---- ------- ",
        price: 95,
        rating: 4.5,
        category: "تاريخ",
        icon: "📜"
    },
    {
        id: 6,
        title: "تعلم البرمجة",
        author: "---- ------ ",
        price: 75,
        rating: 4.4,
        category: "أكاديمي",
        icon: "💻"
    },
    {
        id: 7,
        title: "الرجل الذي بحث عن المعنى",
        author: "---- -------",
        price: 60,
        rating: 4.8,
        category: "تنمية ذاتية",
        icon: "🧠"
    },
    {
        id: 8,
        title: "الأصول",
        author: "---- ------- ",
        price: 70,
        rating: 4.6,
        category: "روايات",
        icon: "📖"
    }
];

let cart = [];

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    loadBooks();
    setupEventListeners();
});

// Load books into the grid
function loadBooks() {
    const booksGrid = document.getElementById('booksGrid');
    booksGrid.innerHTML = '';

    booksData.forEach(book => {
        const bookCard = createBookCard(book);
        booksGrid.appendChild(bookCard);
    });
}

// Create a book card element
function createBookCard(book) {
    const card = document.createElement('div');
    card.className = 'book-card';
    card.innerHTML = `
        <div class="book-image">${book.icon}</div>
        <div class="book-info">
            <h3 class="book-title">${book.title}</h3>
            <p class="book-author">بقلم: ${book.author}</p>
            <div class="book-rating">
                ${'⭐'.repeat(Math.floor(book.rating))} ${book.rating}
            </div>
            <div class="book-price">${book.price} ريال</div>
            <button class="add-to-cart" onclick="addToCart(${book.id})">
                أضف إلى السلة
            </button>
        </div>
    `;
    return card;
}

// Add book to cart
function addToCart(bookId) {
    const book = booksData.find(b => b.id === bookId);
    if (book) {
        const existingItem = cart.find(item => item.id === bookId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...book,
                quantity: 1
            });
        }
        
        updateCartCount();
        showNotification(`تمت إضافة "${book.title}" إلى السلة`);
    }
}

// Remove book from cart
function removeFromCart(bookId) {
    cart = cart.filter(item => item.id !== bookId);
    updateCartCount();
    updateCartDisplay();
}

// Update cart item quantity
function updateCartItemQuantity(bookId, quantity) {
    const item = cart.find(item => item.id === bookId);
    if (item && quantity > 0) {
        item.quantity = quantity;
        updateCartDisplay();
    } else if (quantity <= 0) {
        removeFromCart(bookId);
    }
}

// Update cart count badge
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCount = document.querySelector('.cart-count');
    cartCount.textContent = totalItems;
}

// Update cart display in modal
function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const totalPrice = document.getElementById('totalPrice');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">السلة فارغة</p>';
        totalPrice.textContent = '0';
        return;
    }
    
    let total = 0;
    cartItems.innerHTML = '';
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <button onclick="removeFromCart(${item.id})" style="background: #e74c3c; color: white; border: none; border-radius: 5px; padding: 0.5rem; cursor: pointer;">حذف</button>
            <div>
                <input type="number" value="${item.quantity}" min="1" onchange="updateCartItemQuantity(${item.id}, this.value)" style="width: 60px; padding: 0.25rem; text-align: center;">
                <span class="cart-item-name">${item.title}</span>
            </div>
            <span class="cart-item-price">${itemTotal} ريال</span>
        `;
        cartItems.appendChild(cartItem);
    });
    
    totalPrice.textContent = total;
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #2ecc71;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Setup event listeners
function setupEventListeners() {
    // Login button
    document.querySelector('.login-btn').addEventListener('click', (e) => {
        e.preventDefault();
        openModal('loginModal');
    });

    // Cart button
    document.querySelector('.cart-btn').addEventListener('click', (e) => {
        e.preventDefault();
        openModal('cartModal');
        updateCartDisplay();
    });

    // CTA button
    document.querySelector('.cta-btn').addEventListener('click', () => {
        openModal('loginModal');
    });

    // Register button
    document.querySelector('.register-btn').addEventListener('click', (e) => {
        e.preventDefault();
        showNotification('سيتم توجيهك لصفحة التسجيل قريباً');
    });

    // Close buttons
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', (e) => {
            e.target.closest('.modal').classList.remove('active');
        });
    });

    // Close modal when clicking outside
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });

    // Login form
    document.querySelector('.login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('تم تسجيل الدخول بنجاح!');
        document.getElementById('loginModal').classList.remove('active');
        document.querySelector('.login-form').reset();
    });

    // Newsletter form
    document.querySelector('.newsletter-form').addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('شكراً لاشتراكك في النشرة البريدية!');
        document.querySelector('.newsletter-form').reset();
    });

    // FAQ items
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.closest('.faq-item');
            
            // Close other items
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem && item.classList.contains('active')) {
                    item.classList.remove('active');
                }
            });
            
            // Toggle current item
            faqItem.classList.toggle('active');
        });
    });

    // Checkout button
    document.querySelector('.checkout-btn').addEventListener('click', () => {
        if (cart.length === 0) {
            showNotification('السلة فارغة');
        } else {
            showNotification('سيتم توجيهك لصفحة الدفع قريباً');
            document.getElementById('cartModal').classList.remove('active');
        }
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '#login' && href !== '#register' && href !== '#cart') {
                const element = document.querySelector(href);
                if (element) {
                    e.preventDefault();
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

// Open modal function
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.add('active');
}

// Add animation styles for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    input[type="number"] {
        font-family: Arial, sans-serif;
    }
`;
document.head.appendChild(style);