document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.produto-card');
    const addCartButtons = document.querySelectorAll('.add-carrinho');
    const favButtons = document.querySelectorAll('.fav-btn');
    const openCartBtn = document.getElementById('openCart');
    const closeCartBtn = document.getElementById('closeCart');
    const miniCart = document.getElementById('miniCart');
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartEmpty = document.querySelector('.cart-empty');
    const cartTotalEl = document.getElementById('cartTotal');
    const whatsappCheckout = document.getElementById('whatsappCheckout');
    const repeatOrderBtn = document.getElementById('repeatOrder');
    const whatsappFloat = document.getElementById('whatsappFloat');
    const boxSizeButtons = document.querySelectorAll('.box-size');
    const flavorOptions = document.querySelectorAll('.flavor-option');
    const selectedCountEl = document.getElementById('selectedCount');
    const boxCapacityEl = document.getElementById('boxCapacity');
    const addCustomBoxBtn = document.getElementById('addCustomBox');

    let cart = [];
    let selectedFlavors = new Set();
    let boxCapacity = 6;
    const lastOrder = [
        { name: 'Brigadeiro Belga', price: 5.50, qty: 2 },
        { name: 'Bento Cake Personalizado', price: 45.00, qty: 1 }
    ];

    const currencyFormatter = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });

    function formatPrice(value) {
        return currencyFormatter.format(value);
    }

    function getBoxPrice(capacity) {
        if (capacity === 6) return 49.90;
        if (capacity === 12) return 92.90;
        return 179.90;
    }

    function updateWhatsAppLink() {
        const base = 'https://wa.me/5511999999999?text=';
        const hasItems = cart.length > 0;
        const summary = hasItems
            ? cart.map(item => `${item.qty}x ${item.name}`).join(', ')
            : 'Olá, gostaria de fazer um pedido na Doce Encanto.';
        const total = hasItems
            ? ` Total: ${formatPrice(cart.reduce((sum, item) => sum + item.price * item.qty, 0))}.`
            : '';
        const message = encodeURIComponent(hasItems ? `Olá! Quero pedir: ${summary}.${total}` : summary);

        if (whatsappFloat) whatsappFloat.href = `${base}${message}`;
        whatsappCheckout.onclick = () => window.open(`${base}${message}`, '_blank');
    }

    function updateCartUI() {
        cartItemsContainer.innerHTML = '';
        if (cart.length === 0) {
            cartEmpty.style.display = 'block';
        } else {
            cartEmpty.style.display = 'none';
        }

        cart.forEach(item => {
            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item';
            itemEl.innerHTML = `
                <div>
                    <strong>${item.name}</strong>
                    <span>${item.qty} x ${formatPrice(item.price)}</span>
                </div>
                <div>${formatPrice(item.price * item.qty)}</div>
            `;
            cartItemsContainer.appendChild(itemEl);
        });

        const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
        cartTotalEl.textContent = formatPrice(total);
        updateWhatsAppLink();
    }

    function addToCart(name, price) {
        const existing = cart.find(item => item.name === name);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ name, price, qty: 1 });
        }
        updateCartUI();
        openCart();
    }

    function openCart() {
        miniCart.classList.add('open');
    }

    function closeCart() {
        miniCart.classList.remove('open');
    }

    function updateBoxSummary() {
        selectedCountEl.textContent = selectedFlavors.size;
        boxCapacityEl.textContent = boxCapacity;
    }

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const category = button.dataset.category;
            productCards.forEach(card => {
                const cardCategory = card.dataset.category;
                card.style.display = category === 'all' || cardCategory === category ? 'block' : 'none';
            });
        });
    });

    function activateCategoryFilter(category) {
        const target = Array.from(filterButtons).find(btn => btn.dataset.category === category);
        if (target) target.click();
    }

    function loadCategoryFromQuery() {
        const params = new URLSearchParams(window.location.search);
        const category = params.get('category');
        if (category) {
            activateCategoryFilter(category);
        }
    }

    loadCategoryFromQuery();

    addCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            const card = button.closest('.produto-card');
            const name = card.querySelector('h3').textContent;
            const price = parseFloat(card.dataset.price || card.querySelector('.preco').textContent.replace('R$', '').replace(',', '.'));
            addToCart(name, price);
        });
    });

    favButtons.forEach(button => {
        button.addEventListener('click', () => {
            button.classList.toggle('active');
        });
    });

    openCartBtn.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    repeatOrderBtn.addEventListener('click', () => {
        cart = JSON.parse(JSON.stringify(lastOrder));
        updateCartUI();
        openCart();
    });

    boxSizeButtons.forEach(button => {
        button.addEventListener('click', () => {
            boxSizeButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            boxCapacity = Number(button.dataset.size);
            selectedFlavors.clear();
            flavorOptions.forEach(opt => opt.classList.remove('active'));
            updateBoxSummary();
        });
    });

    flavorOptions.forEach(option => {
        option.addEventListener('click', () => {
            const flavor = option.textContent;
            if (option.classList.contains('active')) {
                option.classList.remove('active');
                selectedFlavors.delete(flavor);
            } else {
                if (selectedFlavors.size >= boxCapacity) {
                    alert('Você já selecionou o máximo de sabores para esta caixa.');
                    return;
                }
                option.classList.add('active');
                selectedFlavors.add(flavor);
            }
            updateBoxSummary();
        });
    });

    addCustomBoxBtn.addEventListener('click', () => {
        if (selectedFlavors.size === 0) {
            alert('Selecione pelo menos um sabor para montar sua caixa.');
            return;
        }
        const price = getBoxPrice(boxCapacity);
        addToCart(`${boxCapacity} unidades - Caixa personalizada`, price);
        selectedFlavors.clear();
        flavorOptions.forEach(opt => opt.classList.remove('active'));
        updateBoxSummary();
    });

    updateBoxSummary();
    updateCartUI();
    updateWhatsAppLink();
});
