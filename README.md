# 🛍️ ACHCHU Ecommerce Website - Simple Version (HTML, CSS, JS)

## ✨ What You Got

A **complete, standalone ecommerce website** with just **3 files**:
- `index.html` - Website structure
- `style.css` - Styling and design
- `script.js` - Functionality and interactivity

**No installation needed. Just open `index.html` in your browser!**

---

## 🚀 How to Use

### Option 1: Open Directly
1. Open the folder `Achchu_Simple` in VS Code
2. Right-click on `index.html`
3. Click "Open with Live Server"
4. Website opens in browser instantly! 🎉

### Option 2: Double Click
Simply double-click `index.html` and it opens in your default browser.

### Option 3: Drag & Drop
Drag `index.html` into your browser window.

---

## ✅ Features Included

### User Features
✅ Browse products with beautiful cards
✅ Search products by name
✅ Filter by category (Electronics, Clothing, Books, Home, Sports)
✅ Sort by newest, price low-to-high, price high-to-low
✅ Add items to shopping cart
✅ View cart with item details
✅ Update quantities in cart
✅ Remove items from cart
✅ Checkout functionality
✅ Cart persists in browser (localStorage)

### Design Features
✅ Modern gradient colors
✅ Fully responsive (mobile, tablet, desktop)
✅ Smooth animations and transitions
✅ Professional UI/UX
✅ Easy navigation
✅ Footer with links
✅ Instagram integration

---

## 📊 What's Inside

### index.html (270 lines)
- Navigation bar
- Hero section
- Features section
- Product grid
- Shopping cart modal
- Footer
- Complete HTML structure

### style.css (500+ lines)
- Responsive design
- Gradient backgrounds
- Flexbox and Grid layouts
- Smooth transitions
- Mobile-friendly
- Professional styling

### script.js (400+ lines)
- 8 sample products
- Add to cart functionality
- Cart management
- Search and filter
- Sorting options
- LocalStorage persistence
- Checkout process

---

## 📱 Sample Products Included

1. Wireless Headphones - ₹3,499
2. Smart Watch - ₹7,999
3. Premium Cotton T-Shirt - ₹499
4. Running Shoes - ₹3,999
5. JavaScript Mastery Book - ₹399
6. Kitchen Organizer Set - ₹1,799
7. Yoga Mat - ₹1,299
8. USB-C Power Bank - ₹1,999

---

## 🎨 Customization Guide

### Change Store Name
Edit `index.html`, find `<div class="logo">🛍️ ACHCHU</div>` and replace "ACHCHU"

### Change Colors
Edit `style.css`, find `#667eea` (purple) and `#764ba2` (dark purple) and replace with your colors

### Change Instagram Link
Edit `index.html`, find `https://instagram.com/achchu.in` and update with your link

### Add More Products
Edit `script.js`, find the `products` array and add new products:
```javascript
{
    id: 9,
    name: "Your Product",
    description: "Product description",
    price: 999,
    discountPrice: 699,
    image: "image-url.jpg",
    category: "Electronics",
    rating: 4.5,
    stock: 50
}
```

### Change Product Images
Use free images from:
- https://unsplash.com
- https://pexels.com
- https://pixabay.com
- Or use placeholder URLs: https://via.placeholder.com/300x200?text=Your+Text

---

## 💾 How Cart Works

### LocalStorage
- Cart data is saved to browser's local storage
- Cart persists even after closing the browser
- Clear cache to reset cart

### How to Clear Cart
1. Open browser console (F12)
2. Type: `localStorage.clear()`
3. Press Enter

---

## 🔧 Browser Compatibility

✅ Chrome
✅ Firefox
✅ Safari
✅ Edge
✅ Mobile browsers

---

## 📂 File Structure

```
Achchu_Simple/
├── index.html       (270 lines)
├── style.css        (500+ lines)
├── script.js        (400+ lines)
└── README.md        (This file)
```

---

## 🎯 Quick Functions Reference

### JavaScript Functions Available:
- `displayProducts(products)` - Show products
- `filterProducts()` - Filter by search/category/sort
- `addToCart(productId)` - Add item to cart
- `removeFromCart(productId)` - Remove from cart
- `updateQuantity(productId, quantity)` - Update quantity
- `toggleCart()` - Open/close cart
- `checkout()` - Complete order
- `updateTotals()` - Calculate cart total

---

## 🚀 Deployment

### Easy Deployment Options:

#### Option 1: GitHub Pages (Free)
1. Create GitHub account
2. Upload these 3 files
3. Enable GitHub Pages
4. Website goes live instantly!

#### Option 2: Netlify (Free)
1. Go to netlify.com
2. Drag and drop the folder
3. Website deployed!

#### Option 3: Vercel (Free)
1. Go to vercel.com
2. Upload the 3 files
3. Get a live URL!

#### Option 4: Host on any server
Just upload the 3 files via FTP/File Manager

---

## 💰 Pricing Features

- Show original and discounted prices
- Automatic discount percentage calculation
- Tax calculation (5%)
- Shipping charges (₹99)
- Total calculation with all charges

---

## 🎁 Add More Features (Easy Customizations)

### Add Product Reviews
Uncomment and modify the review section in HTML

### Add User Login
Add form in HTML and track user in JavaScript

### Add Wishlist
Add wishlist button to products

### Add Multiple Categories
Expand category filter in HTML

### Add Payment Gateway
Integrate Stripe or Razorpay in checkout function

---

## ⚠️ Notes

- Images use placeholder URLs (change to real images)
- Checkout just shows confirmation (integrate payment later)
- No backend needed - all data in browser
- For real business, add database and payment gateway

---

## 📞 Customization Help

### To Change:
1. **Store Name**: Edit line 7 in index.html
2. **Colors**: Edit gradients in style.css
3. **Products**: Edit products array in script.js
4. **Footer Info**: Edit footer section in index.html

---

## 🎉 You're All Set!

**Just open `index.html` and start shopping!** 🛍️

No installation, no servers, no setup required!

---

## 📝 License

MIT License - Free to use and modify

---

## 🙏 Made for

https://www.instagram.com/achchu.in/

Your complete ecommerce solution in 3 simple files! 💪
