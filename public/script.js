// Reservation System
document.addEventListener('DOMContentLoaded', () => {
    // Load data from localStorage or initialize
    let reservations = JSON.parse(localStorage.getItem('reservations')) || [];
    let menuItems = JSON.parse(localStorage.getItem('menuItems')) || [];
    let reviews = JSON.parse(localStorage.getItem('reviews')) || [
        { id: 1, customer: 'John Doe', rating: 5, text: 'Great food and service!', date: '2026-05-20', response: '' },
        { id: 2, customer: 'Jane Smith', rating: 4, text: 'Delicious pasta, but a bit noisy.', date: '2026-05-18', response: '' }
    ];
    let loyaltyCustomers = JSON.parse(localStorage.getItem('loyaltyCustomers')) || [];
    let inventoryItems = JSON.parse(localStorage.getItem('inventoryItems')) || [
        { id: 1, name: 'Tomatoes', quantity: 12, unit: 'kg', threshold: 5 },
        { id: 2, name: 'Chicken Breast', quantity: 8, unit: 'kg', threshold: 3 },
        { id: 3, name: 'Flour', quantity: 5, unit: 'kg', threshold: 2 }
    ];

    // Save to localStorage function
    const saveAll = () => {
        localStorage.setItem('reservations', JSON.stringify(reservations));
        localStorage.setItem('menuItems', JSON.stringify(menuItems));
        localStorage.setItem('reviews', JSON.stringify(reviews));
        localStorage.setItem('loyaltyCustomers', JSON.stringify(loyaltyCustomers));
        localStorage.setItem('inventoryItems', JSON.stringify(inventoryItems));
        renderAll();
    };

    // Render functions
    const renderReservations = () => {
        const reservationsUl = document.getElementById('reservations-ul');
        reservationsUl.innerHTML = '';
        reservations.sort((a, b) => new Date(`${a.date} ${a.time}`) - new Date(`${b.date} ${b.time}`))
            .forEach(res => {
                const li = document.createElement('li');
                li.innerHTML = `
                    <span>${res.customer} - ${res.partySize} people - ${res.date} ${res.time}</span>
                    <span class="status-badge status-${res.status || 'pending'}">${res.status || 'pending'}</span>
                `;
                reservationsUl.appendChild(li);
            });
    };

    const renderMenu = () => {
        const menuUl = document.getElementById('menu-ul');
        menuUl.innerHTML = '';
        menuItems.forEach(item => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span><strong>${item.name}</strong> (${item.category}) - $${item.price}</span>
                <span>${item.description}</span>
            `;
            menuUl.appendChild(li);
        });
    };

    const renderReviews = () => {
        const reviewsList = document.getElementById('reviews-list');
        reviewsList.innerHTML = '';
        reviews.forEach(review => {
            const div = document.createElement('div');
            div.className = 'review-item';
            div.innerHTML = `
                <div class="review-header">
                    <span class="review-customer">${review.customer}</span>
                    <span class="review-rating">⭐${review.rating}</span>
                    <span class="review-date">${review.date}</span>
                </div>
                <p class="review-text">${review.text}</p>
                ${review.response ? `<p class="review-response"><strong>Our Response:</strong> ${review.response}</p>` : ''}
            `;
            reviewsList.appendChild(div);
        });
    };

    const renderLoyalty = () => {
        const loyaltyList = document.getElementById('loyalty-list');
        loyaltyList.innerHTML = '';
        loyaltyCustomers.forEach(customer => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${customer.name} (${customer.email})</span>
                <span class="points">${customer.points} points</span>
            `;
            loyaltyList.appendChild(li);
        });
    };

    const renderInventory = () => {
        const inventoryList = document.getElementById('inventory-list');
        inventoryList.innerHTML = '';
        inventoryItems.forEach(item => {
            const li = document.createElement('li');
            li.className = item.quantity <= item.threshold ? 'low-stock' : '';
            li.innerHTML = `
                <span>${item.name}: ${item.quantity} ${item.unit}</span>
                <span>${item.quantity <= item.threshold ? 'LOW STOCK' : 'In Stock'}</span>
            `;
            inventoryList.appendChild(li);
        });
    };

    // Event listeners for forms
    document.getElementById('reservation-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const newReservation = {
            id: Date.now(),
            customerName: document.getElementById('customer-name').value,
            partySize: parseInt(document.getElementById('party-size').value),
            date: document.getElementById('reservation-date').value,
            time: document.getElementById('reservation-time').value,
            status: 'pending'
        };
        reservations.push(newReservation);
        saveAll();
        e.target.reset();
    });

    document.getElementById('menu-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const newMenuItem = {
            id: Date.now(),
            name: document.getElementById('item-name').value,
            description: document.getElementById('item-description').value,
            price: parseFloat(document.getElementById('item-price').value),
            category: document.getElementById('item-category').value
        };
        menuItems.push(newMenuItem);
        saveAll();
        e.target.reset();
    });

    document.getElementById('response-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const reviewId = parseInt(document.getElementById('review-id').value);
        const responseText = document.getElementById('response-text').value;
        const review = reviews.find(r => r.id === reviewId);
        if (review) {
            review.response = responseText;
            saveAll();
            e.target.reset();
        } else {
            alert('Review not found!');
        }
    });

    document.getElementById('loyalty-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const newCustomer = {
            id: Date.now(),
            name: document.getElementById('loyalty-name').value,
            email: document.getElementById('loyalty-email').value,
            points: parseInt(document.getElementById('loyalty-points').value) || 0
        };
        loyaltyCustomers.push(newCustomer);
        saveAll();
        e.target.reset();
    });

    document.getElementById('inventory-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const newItem = {
            id: Date.now(),
            name: document.getElementById('inv-item-name').value,
            quantity: parseInt(document.getElementById('inv-quantity').value),
            unit: document.getElementById('inv-unit').value,
            threshold: parseInt(document.getElementById('inv-threshold').value) || 5
        };
        inventoryItems.push(newItem);
        saveAll();
        e.target.reset();
    });

    // Initial render
    renderAll();
});

function renderAll() {
    renderReservations();
    renderMenu();
    renderReviews();
    renderLoyalty();
    renderInventory();
}