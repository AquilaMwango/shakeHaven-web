const USD_TO_ZMW = 25;

const products = [
    { id: 1, name: "Classic Vanilla", description: "Creamy vanilla ice cream", price: 5.99, emoji: "🍦",
        comboItems: [
            {id: 111, name: "Vanilla Cone", price: 3.99, emoji:"🍦"},
            {id: 112, name: "Vanilla Cup", price: 4.49, emoji:"🍨"},
            {id: 113, name: "Extra Sprinkels", price: 1.00, emoji:"🍬"},
            {id: 114, name: "Whipped Cream", price: 1.50, emoji:"🍥"},
        ]
     },
    { id: 2, name: "Chocolate Fudge", description: "Rich chocolate ice cream", price: 6.49, emoji: "🍫",
        comboItems: [
            {id: 211, name: "Chocolate Cone", price: 4.49, emoji:"🍦"},
            {id: 212, name: "Chocolate Cup", price: 4.99, emoji:"🍨"},
            {id: 213, name: "Extra Fudge", price: 1.50, emoji:"🍫"},
            {id: 214, name: "Nuts Topping", price: 1.75, emoji:"🥜"},
        ]
     },
    { id: 3, name: "Strawberry Swirl", description: "Fresh strawberry ice cream", price: 6.99, emoji: "🍓",
        comboItems: [
            {id: 311, name: "Strawberry Cone", price: 4.99, emoji:"🍦"},
            {id: 312, name: "Strawberry Cup", price: 5.49, emoji:"🍨"},
            {id: 313, name: "Fresh Strawberries", price: 2.00, emoji:"🍓"},
            {id: 314, name: "Honey Drizzle", price: 1.50, emoji:"🍯"},
        ]
    },
    { id: 4, name: "Mint Chocolate Chip", description: "Refreshing mint with chocolate chips", price: 7.49, emoji: "🍃",
        comboItems: [
            {id: 411, name: "Mint Cone", price: 5.49, emoji:"🍦"},
            {id: 412, name: "Mint Cup", price: 5.99, emoji:"🍨"},
            {id: 413, name: "Chocolate Chips", price: 1.75, emoji:"🍫"},
            {id: 414, name: "Mint Syrup", price: 1.50, emoji:"🍃"},
        ]   
    },
    { id: 5, name: "Cookies & Cream", description: "Vanilla ice cream with cookie pieces", price: 7.99, emoji: "🍪",
        comboItems: [
            {id: 511, name: "Cookies Cone", price: 5.99, emoji:"🍦"},
            {id: 512, name: "Cookies Cup", price: 6.49, emoji:"🍨"},
            {id: 513, name: "Extra Cookies", price: 2.00, emoji:"🍪"},
        ]
     },
    { id: 6, name: "Pistachio Delight", description: "Nutty pistachio ice cream", price: 8.49, emoji: "🌰",
        comboItems: [
            {id: 611, name: "Pistachio Cone", price: 6.49, emoji:"🍦"},
            {id: 612, name: "Pistachio Cup", price: 6.99, emoji:"🍨"},
            {id: 613, name: "Chopped Pistachios", price: 2.50, emoji:"🌰"},
        ]
     },
    { id: 7, name: "Mango Sorbet", description: "Tropical mango sorbet", price: 6.99, emoji: "🥭",
        comboItems: [
            {id: 711, name: "Mango Cone", price: 4.99, emoji:"🍦"},
            {id: 712, name: "Mango Cup", price: 5.49, emoji:"🍨"},
            {id: 713, name: "Fresh Mango Slices", price: 2.00, emoji:"🥭"},
        ]
    },
    { id: 8, name: "Coffee Bliss", description: "Rich coffee flavored ice cream", price: 7.49, emoji: "☕",
        comboItems: [
            {id: 811, name: "Coffee Cone", price: 5.49, emoji:"🍦"},
            {id: 812, name: "Coffee Cup", price: 5.99, emoji:"🍨"},
            {id: 813, name: "Espresso Shot", price: 2.00, emoji:"☕"},
        ]
    },
    { id: 9, name: "Salted Caramel", description: "Sweet and salty caramel ice cream", price: 8.99, emoji: "🍯",
        comboItems: [
            {id: 911, name: "Caramel Cone", price: 6.99, emoji:"🍦"},
            {id: 912, name: "Caramel Cup", price: 7.49, emoji:"🍨"},
            {id: 913, name: "Extra Caramel", price: 2.50, emoji:"🍯"},
            {id: 914, name: "Extra Sprincles", price: 1.45, emoji:"🍬"}
        ]
    },
    { id: 10, name: "Birthday Cake", description: "Funfetti cake batter ice cream", price: 7.99, emoji: "🎂",
      comboItems: [
          {id: 101, name: "Chocolate Cake", price: 15.99, emoji:"🍫"},
          {id: 102, name: "Red Velvet Cake", price: 16.49, emoji:"❤️"},
          {id: 103, name: "Carrot Cake", price: 16.99, emoji:"🥕"},
          {id: 104, name: "Lemon Cake", price: 15.50, emoji: "🍋"},
          {id: 105, name: "Vanilla Cake", price: 14.99, emoji: "🍰"}
      ]
    },
    { id: 11, name: "Chocolate Brownie", description: "Decadent chocolate brownie ice cream", price: 8.49, emoji: "🍫",},
    { id: 12, name: "Tiramisu", description: "Classic Italian tiramisu ice cream", price: 9.49, emoji: "🇮🇹",},
];

let cart = [];

function formatZMW(amount) {
    return "ZMW " + (amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function renderProducts() {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = products.map(product => {
        let comboHTML = '';
        if (product.comboItems) {
            comboHTML = `
            <button class="combo-toggle" onclick="toggleCombo(${product.id})">Show Combos 🍰</button>
            <div class="combo-items" id="combo-${product.id}">
                ${product.comboItems.map(c => `
                    <div class="product-card">
                        <div class="product-image">${c.emoji}</div>
                        <div class="product-name">${c.name}</div>
                        <div class="product-price">${formatZMW(c.price*USD_TO_ZMW)}</div>
                        <button class="add-to-cart" onclick="addToCart(${c.id}, true)">Add to Cart 😍</button>
                    </div>`).join('')}
            </div>`;
        }

        return `
            <div class="product-card">
                <div class="product-image">${product.emoji}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-description">${product.description}</div>
                <div class="product-price">${formatZMW(product.price*USD_TO_ZMW)}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to My Cart 😘</button>
                ${comboHTML}
            </div>`;
    }).join('');
}

function toggleCombo(productId) {
    const combo = document.getElementById(`combo-${productId}`);
    if(combo) combo.style.display = combo.style.display === 'flex' ? 'none' : 'flex';
}

function addToCart(productId, isCombo=false) {
    let product = null;
    if(isCombo){
        products.forEach(p => { 
            if(p.comboItems) {
                const found = p.comboItems.find(c => c.id===productId);
                if(found) product = found;
            }
        });
    } else {
        product = products.find(p => p.id===productId);
    }
    if(!product) return;

    const existing = cart.find(i=>i.id===productId);
    if(existing) existing.quantity += 1;
    else cart.push({...product, quantity: 1});

    updateCartDisplay();
    showNotification(`${product.name} added to cart! 😍`);
}

function updateCartDisplay() {
    const count = cart.reduce((sum,i)=>sum+i.quantity,0);
    const total = cart.reduce((sum,i)=>sum+i.price*USD_TO_ZMW*i.quantity,0);

    document.getElementById('cart-count').textContent = count;
    document.getElementById('cart-total').textContent = formatZMW(total);

    const itemsDiv = document.getElementById('cart-items');
    if(cart.length===0){
        itemsDiv.innerHTML = '<p>Your cart is empty 😢</p>'; 
        return; 
    }
    itemsDiv.innerHTML = cart.map(item=>`
        <div class="cart-item">
            <span>${item.name} (${item.quantity})</span>
            <span>${formatZMW(item.price*USD_TO_ZMW*item.quantity)}</span>
        </div>
    `).join('');
}

function toggleCart() {
    document.getElementById('cart-details').classList.toggle('show');
}

function clearCart() {
    cart = [];
    updateCartDisplay();
    showNotification('Cart cleared! 🗑️');
}

function checkout() {
    if(cart.length===0){
        showNotification('Your cart is empty 😏');
        return;
    }
    const total = cart.reduce((sum,i)=>sum+i.price*USD_TO_ZMW*i.quantity,0);
    const orderSummary = cart.map(i=>`${i.quantity}x ${i.name}`).join(', ');
    showNotification(`You ordered: ${orderSummary} for ${formatZMW(total)} 🚀`);

    cart = [];
    updateCartDisplay();
    document.getElementById('cart-details').classList.remove('show');
}

function showNotification(msg){
    const n = document.getElementById('notification');
    n.textContent = msg;
    n.classList.add('show');
    setTimeout(()=> n.classList.remove('show'), 3500);
}


// Initialize
renderProducts();
updateCartDisplay();
