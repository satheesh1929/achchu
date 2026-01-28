// Product Data with Local Images
const products = [
    {
        id: 1,
        name: "Customized Calendar 2024",
        description: "Personalized wall calendar for 2024. High-quality print on glossy paper. Perfect for home or office decor to keep track of your important dates.",
        price: 499,
        discountPrice: 299,
        image: "assets/images/Calender1.png",
        category: "Home",
        rating: 4.8,
        ratingCount: "1,240",
        reviewCount: "320",
        stock: 50,
        specs: {
            "Size": "A3",
            "Paper": "Glossy 180gsm",
            "Binding": "Spiral",
            "Year": "2024"
        }
    },
    {
        id: 2,
        name: "Premium Photo Frame",
        description: "Elegant wooden photo frame to cherish your memories. Comes with a glass front and sturdy back stand. Suitable for 5x7 inch photos.",
        price: 899,
        discountPrice: 599,
        image: "assets/images/Photo frame.png",
        category: "Home",
        rating: 4.6,
        ratingCount: "850",
        reviewCount: "120",
        stock: 30,
        specs: {
            "Material": "Synthetic Wood",
            "Photo Size": "5x7 inch",
            "Mount Type": "Wall/Table",
            "Color": "Black"
        }
    },
    {
        id: 3,
        name: "Men's Cotton T-Shirt - Blue",
        description: "Premium cotton t-shirt in navy blue. Soft fabric, comfortable fit, and durable stitching. Ideal for casual outings and daily wear.",
        price: 999,
        discountPrice: 499,
        image: "assets/images/T-Shirt1.png",
        category: "Clothing",
        rating: 4.4,
        ratingCount: "3,500",
        reviewCount: "500",
        stock: 100,
        specs: {
            "Material": "100% Cotton",
            "Fit": "Regular",
            "Sleeve": "Half Sleeve",
            "Neck": "Round Neck"
        }
    },
    {
        id: 4,
        name: "Graphic Printed T-Shirt",
        description: "Trendy graphic printed t-shirt. Fade-proof print and breathable fabric. Style it with jeans for a cool look.",
        price: 1299,
        discountPrice: 699,
        image: "assets/images/T-Shirt2.png",
        category: "Clothing",
        rating: 4.5,
        ratingCount: "2,100",
        reviewCount: "400",
        stock: 45,
        specs: {
            "Material": "Cotton Blend",
            "Print": "HD Digital",
            "Wash Care": "Machine Wash",
            "Size": "M, L, XL"
        }
    },
    {
        id: 5,
        name: "Summer Vibe T-Shirt",
        description: "Bright and colorful t-shirt perfect for summer. Sweat-absorbent fabric keeps you cool all day.",
        price: 1199,
        discountPrice: 599,
        image: "assets/images/T-Shirt3.png",
        category: "Clothing",
        rating: 4.7,
        ratingCount: "1,800",
        reviewCount: "250",
        stock: 60,
        specs: {
            "Material": "Pure Cotton",
            "Pattern": "Abstract",
            "Occasion": "Casual",
            "Fit": "Slim Fit"
        }
    },
    {
        id: 6,
        name: "Wall Calendar Landscape",
        description: "Beautiful landscape scenery calendar. Large dates for easy reading. Great gift for nature lovers.",
        price: 599,
        discountPrice: 349,
        image: "assets/images/Calender2.png",
        category: "Home",
        rating: 4.3,
        ratingCount: "900",
        reviewCount: "150",
        stock: 40,
        specs: {
            "Theme": "Nature",
            "Orientation": "Landscape",
            "Pages": "12",
            "Hanging": "Wall Hook"
        }
    },
    {
        id: 7,
        name: "Desk Calendar 2024",
        description: "Compact desk calendar for your workspace. Minimalist design with space for notes.",
        price: 399,
        discountPrice: 199,
        image: "assets/images/Calender3.png",
        category: "Books",
        rating: 4.5,
        ratingCount: "2,200",
        reviewCount: "400",
        stock: 80,
        specs: {
            "Type": "Table Top",
            "Size": "6x8 inch",
            "Base": "Cardboard",
            "Planner": "Yes"
        }
    },
    {
        id: 8,
        name: "Executive Office Planner",
        description: "Professional office planner and calendar combo. Premium finish and elegant look.",
        price: 799,
        discountPrice: 449,
        image: "assets/images/Calender4.png",
        category: "Books",
        rating: 4.9,
        ratingCount: "500",
        reviewCount: "100",
        stock: 20,
        specs: {
            "Material": "Premium Paper",
            "Binding": "Wire-O",
            "Feature": "Holidays Marked",
            "Language": "English"
        }
    }
];

// Cart Array
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize App
document.addEventListener('DOMContentLoaded', function () {
    updateCartCount();

    // Check which page we are on
    if (document.getElementById('productsGrid')) {
        // Home Page
        displayProducts(products);
        setupHomeListeners();
        // Intersection Observer for Home
        setupAnimations();
    } else if (document.getElementById('mainProductImage')) {
        // Product Details Page
        loadProductDetails();
    } else if (document.getElementById('cartItemsPage')) {
        // Cart Page
        renderCartPage();
    }

    // Global animations
    setupAnimations();
});

function setupAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

    // Add animation classes to elements dynamically if not present
    document.querySelectorAll('.product-card').forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

// Render Cart Page
function renderCartPage() {
    const container = document.getElementById('cartItemsPage');
    const emptyView = document.getElementById('emptyCartView');
    const mainContainer = document.getElementById('cartContainer');

    if (cart.length === 0) {
        if (mainContainer) mainContainer.style.display = 'none';
        if (emptyView) emptyView.style.display = 'flex';
        return;
    }

    if (mainContainer) mainContainer.style.display = 'grid';
    if (emptyView) emptyView.style.display = 'none';

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <a href="product.html?id=${item.id}" class="cart-item-name">${item.name}</a>
                <div class="cart-item-price">₹${item.discountPrice || item.price}</div>
                <div class="quantity-control">
                    <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <input type="number" value="${item.quantity}" readonly>
                    <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">REMOVE</button>
            </div>
        </div>
    `).join('');

    updatePageTotals();
}

function updatePageTotals() {
    const subtotal = cart.reduce((total, item) => total + ((item.discountPrice || item.price) * item.quantity), 0);
    const shipping = cart.length > 0 ? 99 : 0; // Or free
    // Logic: Free shipping if > 500 maybe? Let's stick to simple
    const deliveryCharge = subtotal > 500 ? 0 : 40;

    // Update Sidebar
    const subEl = document.getElementById('pageSubtotal');
    const shipEl = document.getElementById('pageShipping');
    const totEl = document.getElementById('pageTotal');

    if (subEl) subEl.textContent = `₹${subtotal}`;
    if (shipEl) {
        shipEl.textContent = deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`;
        shipEl.style.color = deliveryCharge === 0 ? 'var(--success)' : '#212121';
    }
    if (totEl) totEl.textContent = `₹${subtotal + deliveryCharge}`;
}

// Setup Home Event Listeners
function setupHomeListeners() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const sortFilter = document.getElementById('sortFilter');

    if (searchInput) searchInput.addEventListener('input', filterProducts);
    if (categoryFilter) categoryFilter.addEventListener('change', filterProducts);
    if (sortFilter) sortFilter.addEventListener('change', filterProducts);
}

// Display Products (Home Page)
function displayProducts(productsToShow) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    grid.innerHTML = '';

    if (productsToShow.length === 0) {
        grid.innerHTML = '<div class="empty-cart" style="grid-column: 1/-1"><div class="empty-cart-icon">📭</div><p>No products found</p></div>';
        return;
    }

    productsToShow.forEach(product => {
        const discount = product.discountPrice ? Math.round(((product.price - product.discountPrice) / product.price) * 100) : 0;
        const card = document.createElement('div');
        card.className = 'product-card';
        // Make the whole card clickable for details
        card.onclick = (e) => {
            if (!e.target.classList.contains('add-to-cart-btn')) {
                window.location.href = `product.html?id=${product.id}`;
            }
        };

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-rating">${product.rating} ★</div>
                <div class="product-description">${product.description.substring(0, 50)}...</div>
                <div class="product-price">
                    ${product.discountPrice ? `
                        <span class="current-price">₹${product.discountPrice}</span>
                        <span class="original-price">₹${product.price}</span>
                        <span class="discount-badge">${discount}% off</span>
                    ` : `
                        <span class="current-price">₹${product.price}</span>
                    `}
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Load Product Details (Product Page)
function loadProductDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = products.find(p => p.id === productId);

    if (!product) {
        document.querySelector('.product-container').innerHTML = '<h2>Product not found</h2>';
        return;
    }

    // Set page title
    document.title = `${product.name} - ACHCHU`;

    // Populate Data
    // Use object-fit cover/contain appropriately via CSS, but source needs to be correct
    document.getElementById('mainProductImage').src = product.image;
    document.getElementById('productTitle').textContent = product.name;
    document.getElementById('breadCategory').textContent = product.category;
    document.getElementById('breadName').textContent = product.name;
    document.getElementById('productRating').textContent = `${product.rating} ★`;
    document.querySelector('.rating-count').textContent = `${product.ratingCount || '100'} Ratings & ${product.reviewCount || '10'} Reviews`;

    if (product.discountPrice) {
        document.getElementById('pdPrice').textContent = `₹${product.discountPrice}`;
        document.getElementById('pdOriginalPrice').textContent = `₹${product.price}`;
        const discount = Math.round(((product.price - product.discountPrice) / product.price) * 100);
        document.getElementById('pdDiscount').textContent = `${discount}% off`;
    } else {
        document.getElementById('pdPrice').textContent = `₹${product.price}`;
        document.getElementById('pdOriginalPrice').style.display = 'none';
        document.getElementById('pdDiscount').style.display = 'none';
    }

    document.getElementById('pdDescription').textContent = product.description;

    // Dynamic Specs
    const table = document.querySelector('.product-details-table');
    // Clear existing dynamic rows if any (keep static headers if you want, but here we append)
    // Actually our HTML has some static ones? Let's clear and rebuild or just append.
    // The HTML has "In The Box" and "Generic Name". We'll just update Generic Name and append others.
    document.getElementById('specGenericName').textContent = product.category;

    // Remove old dynamic rows if re-rendering (not likely here, but good practice)
    const existingDynamic = table.querySelectorAll('.dynamic-spec');
    existingDynamic.forEach(el => el.remove());

    if (product.specs) {
        Object.entries(product.specs).forEach(([key, value]) => {
            const row = document.createElement('div');
            row.className = 'spec-row dynamic-spec';
            row.innerHTML = `<div class="spec-key">${key}</div><div class="spec-value">${value}</div>`;
            table.appendChild(row);
        });
    }
}

// Filter Logic
function filterProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const sortBy = document.getElementById('sortFilter').value;

    let filtered = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm);
        const matchesCategory = category === 'all' || product.category === category;
        return matchesSearch && matchesCategory;
    });

    if (sortBy === 'price-low') {
        filtered.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
    } else if (sortBy === 'price-high') {
        filtered.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
    }

    displayProducts(filtered);
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartCount();
    alert('✅ Product added to cart!');
}

function addToCartFromDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    if (productId) {
        addToCart(productId);
    }
}

function buyNow() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    if (productId) {
        const item = cart.find(i => i.id === productId);
        if (!item) {
            addToCart(productId); // Add to cart if not present
        }
        toggleCart(); // Open cart to proceed
    }
}

// Cart Management
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    displayCart();
    if (document.getElementById('cartItemsPage')) renderCartPage();
}

function updateQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            saveCart();
            updateCartCount();
            displayCart();
            if (document.getElementById('cartItemsPage')) renderCartPage();
        }
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const badges = document.querySelectorAll('#cart-count'); // Update all badges
    badges.forEach(b => b.textContent = `(${count})`);
}

function displayCart() {
    const cartItemsDiv = document.getElementById('cartItems');
    if (!cartItemsDiv) return; // Only if modal exists

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<div class="empty-cart"><div class="empty-cart-icon">🛒</div><p>Your cart is empty</p></div>';
        updateTotals();
        return;
    }

    cartItemsDiv.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: contain;">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.discountPrice || item.price}</div>
            </div>
            <div class="quantity-control">
                <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                <input type="number" value="${item.quantity}" readonly>
                <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})" style="margin-left:auto;">×</button>
        </div>
    `).join('');

    updateTotals();
}

function updateTotals() {
    // Modal totals (basic)
    const subtotal = cart.reduce((total, item) => total + ((item.discountPrice || item.price) * item.quantity), 0);
    const shipping = cart.length > 0 ? 99 : 0;
    const tax = Math.round(subtotal * 0.05);
    const total = subtotal + shipping + tax;

    const subEl = document.getElementById('subtotal');
    const shipEl = document.getElementById('shipping');
    const taxEl = document.getElementById('tax');
    const totEl = document.getElementById('total');

    if (subEl) subEl.textContent = `₹${subtotal}`;
    if (shipEl) shipEl.textContent = cart.length > 0 ? `₹${shipping}` : '₹0';
    if (taxEl) taxEl.textContent = `₹${tax}`;
    if (totEl) totEl.textContent = `₹${total}`;
}

function toggleCart() {
    // If we are on cart page, don't open modal? Or maybe direct to cart page?
    // Let's redirect to cart page for better experience if requested
    // But specific "Cart" link in nav goes to cart.html
    // The modal can remain for quick view on other pages
    const modal = document.getElementById('cartModal');
    if (modal) {
        if (modal.style.display === 'block') {
            modal.style.display = 'none';
        } else {
            modal.style.display = 'block';
            displayCart();
        }
    } else {
        // If no modal (e.g. cart page), maybe just reload or nothing
        window.location.href = 'cart.html';
    }
}

function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    // Get total from whichever view is active
    let totalText = '0';
    const modalTotal = document.getElementById('total');
    const pageTotal = document.getElementById('pageTotal');

    if (pageTotal && pageTotal.offsetParent !== null) {
        totalText = pageTotal.textContent;
    } else if (modalTotal) {
        totalText = modalTotal.textContent;
    }

    const confirmPayment = confirm(`Total Amount to Pay: ${totalText}\n\nClick OK to proceed to secure payment via Razorpay.`);

    if (confirmPayment) {
        // Open payment link in new tab
        window.open("https://razorpay.me/@mugavarithazhai", "_blank");

        // Clear cart and show success message
        cart = [];
        saveCart();
        updateCartCount();

        // Close modal if open
        const modal = document.getElementById('cartModal');
        if (modal) modal.style.display = 'none';

        // Refresh view
        if (document.getElementById('cartItemsPage')) renderCartPage();
        if (document.getElementById('productsGrid')) displayProducts(products);

        // Show success message (delayed slightly to allow tab to open)
        setTimeout(() => {
            alert(`✅ Order Initiated!\n\nPlease complete the payment in the new tab.\n\nThank you for choosing ACHCHU!`);
        }, 1000);
    }

}

// Window click for modal close
window.onclick = function (event) {
    const modal = document.getElementById('cartModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Scroll support
function scrollToProducts() {
    const el = document.getElementById('products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// Mobile Menu Toggle
function toggleMenu() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
}
