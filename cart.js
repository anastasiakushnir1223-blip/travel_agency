const discover = document.querySelectorAll('.Discover');
const counters = document.querySelectorAll('.cart-count');
const list = document.querySelector('.list');
const emptyText = document.querySelector('.empty');
const totalSumEl = document.getElementById('total-sum');
const checkoutBtn = document.getElementById('checkout-btn');

const prices = {
    'Egypt Pyramids': 450,
    'White House': 520,
    'France': 380,
    'Italy': 410
    };

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveAndUpdate() {
localStorage.setItem('cart', JSON.stringify(cart));
show();
}

discover.forEach((btn) => {
btn.addEventListener('click', () => {
const card = btn.closest('.card-hot');
const nameEl = card ? card.querySelector('.name') : null;
if (!nameEl) return;

    const name = nameEl.textContent.trim();
    const price = prices[name] || 300;

    cart.push({ name, price });
    saveAndUpdate();

    const oldText = btn.textContent;
    btn.textContent = 'Added ✓';
    setTimeout(() => {
        btn.textContent = oldText;
    }, 1000);
});
});

function show() {
counters.forEach((el) => {
el.textContent = cart.length;
});

const totalSum = cart.reduce((sum, item) => sum + (item.price || 0), 0);
if (totalSumEl) {
    totalSumEl.textContent = `$${totalSum}`;
}

if (checkoutBtn) {
    checkoutBtn.disabled = cart.length === 0;
}

if (emptyText) {
    emptyText.style.display = cart.length === 0 ? 'block' : 'none';
}

if (!list) return;

list.innerHTML = '';
cart.forEach((item, i) => {
    const title = typeof item === 'string' ? item : item.name;
    const price = typeof item === 'string' ? (prices[item] || 300) : item.price;

    list.innerHTML += `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${title}</h4>
                <p>7 Days • Luxury • Breakfast</p>
            </div>
            <div class="cart-item-side">
                <strong>$${price}</strong>
                <button type="button" class="remove" onclick="removeItem(${i})">Remove</button>
            </div>
        </div>
    `;
});
}

function removeItem(i) {
cart.splice(i, 1);
saveAndUpdate();
}

show();