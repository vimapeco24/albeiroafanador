// Cart functionality
let cart = [];
try {
    cart = JSON.parse(localStorage.getItem('cart')) || [];
} catch (e) {
    cart = [];
    localStorage.removeItem('cart');
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }
    saveCart();
    updateCartUI();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function updateQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = quantity;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function updateCartUI() {
    const cartCount = document.querySelector('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (cartCount) {
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'block' : 'none';
    }

    const cartItemsBody = document.getElementById('cart-items-body');
    const cartEmpty = document.querySelector('.cart-empty');
    const cartContent = document.querySelector('.cart-content');
    const cartTotal = document.getElementById('cart-total');

    if (cartItemsBody) {
        if (cart.length === 0) {
            cartEmpty.style.display = 'block';
            cartContent.style.display = 'none';
        } else {
            cartEmpty.style.display = 'none';
            cartContent.style.display = 'block';
            
            cartItemsBody.innerHTML = cart.map(item => {
                // Fix image path for cart page (root level)
                let imgSrc = item.image || '';
                if (imgSrc.startsWith('../')) {
                    imgSrc = imgSrc.replace('../', '');
                }
                return `
                <tr>
                    <td class="cart-item-info">
                        <img src="${escapeHTML(imgSrc)}" alt="${escapeHTML(item.name)}" class="cart-item-image">
                        <div>
                            <h4>${escapeHTML(item.name)}</h4>
                            <p>$${item.price.toLocaleString('es-CO')},00 COP</p>
                        </div>
                    </td>
                    <td class="cart-item-quantity">
                        <button onclick="updateQuantity('${escapeHTML(item.id)}', ${item.quantity - 1})">-</button>
                        <input type="number" value="${item.quantity}" min="1" onchange="updateQuantity('${escapeHTML(item.id)}', parseInt(this.value))">
                        <button onclick="updateQuantity('${escapeHTML(item.id)}', ${item.quantity + 1})">+</button>
                    </td>
                    <td class="cart-item-total">
                        <p>$${(item.price * item.quantity).toLocaleString('es-CO')},00 COP</p>
                        <button onclick="removeFromCart('${escapeHTML(item.id)}')" class="remove-btn">Eliminar</button>
                    </td>
                </tr>`;
            }).join('');
            
            cartTotal.textContent = `$${getCartTotal().toLocaleString('es-CO')},00 COP`;
        }
    }
}

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', updateCartUI);
