// main.js - Global Interactions & Form Validation

/* --- Global Product Database --- */
const productsDB = [
    { id: "navy_suit", category: "mens", title:"Navy Suit", price: 195.99, img: "mens_suit.png" },
    { id: "casual_shirt", category: "mens", title:"Casual Button-Down", price: 35.00, img: "casual_shirt.png" },
    { id: "khaki_chinos", category: "mens", title:"Khaki Chinos", price: 48.50, img: "chinos.png" },
    { id: "leather_boots", category: "mens", title:"Leather Boots", price: 85.00, img: "leather_boots.png" },
    { id: "summer_dress", category: "womens", title:"Summer Dress", price: 45.99, img: "floral_dress.png" },
    { id: "silk_blouse", category: "womens", title:"Silk Blouse", price: 35.00, img: "silk_blouse.png" },
    { id: "pleated_skirt", category: "womens", title:"Pleated Skirt", price: 28.50, img: "pleated_skirt.png" },
    { id: "red_heels", category: "womens", title:"Red Heels", price: 65.00, img: "red_heels.png" },
    { id: "leather_bag", category: "accessories", title:"Leather Messenger Bag", price: 120.00, img: "leather_bag.png" },
    { id: "aviator_sunglasses", category: "accessories", title:"Aviator Sunglasses", price: 60.00, img: "sunglasses.png" },
    { id: "elegant_watch", category: "accessories", title:"Elegant Analog Watch", price: 150.00, img: "elegant_watch.png" },
    { id: "floral_dress", category: "dresses", title:"Floral Summer Dress", price: 55.00, img: "floral_dress.png" },
    { id: "evening_gown", category: "dresses", title:"Velvet Evening Gown", price: 120.00, img: "evening_gown.png" },
    { id: "satin_slip", category: "dresses", title:"Satin Slip Dress", price: 85.00, img: "satin_slip.png" }
];

/* --- Global Cart State Management --- */
function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cartArray) {
    localStorage.setItem('cart', JSON.stringify(cartArray));
}

function updateCartBadge() {
    let cart = getCart();
    let totalItems = 0;
    cart.forEach(item => totalItems += parseInt(item.qty));
    
    document.querySelectorAll('.cart-count').forEach(badge => {
        badge.textContent = totalItems;
    });
}

document.addEventListener('DOMContentLoaded', () => {

    // 1. Immediately update Cart Bubbles everywhere
    updateCartBadge();

    /* --- Navbar Toggle --- */
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if(menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    /* --- Scroll to Top Button --- */
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    if(scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollTopBtn.style.display = 'flex';
            } else {
                scrollTopBtn.style.display = 'none';
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /* --- Product Gallery Interactions --- */
    const mainImg = document.getElementById('mainImage');
    const thumbnails = document.querySelectorAll('.thumbnail-row img');
    if(mainImg && thumbnails.length > 0) {
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', function() {
                thumbnails.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                mainImg.src = this.src;
            });
        });
    }


    /* --- Dynamic Grid Rendering --- */
    const productsGrid = document.querySelector('.products-grid');
    if (productsGrid) {
        let category = productsGrid.getAttribute('data-category');
        let filteredProducts = productsDB;
        if (category && category !== 'all') {
            filteredProducts = productsDB.filter(p => p.category === category);
        }
        
        productsGrid.innerHTML = '';
        filteredProducts.forEach(p => {
            let cardDiv = document.createElement('div');
            cardDiv.className = 'product-card';
            cardDiv.innerHTML = `
                <img src="${p.img}" alt="${p.title}">
                <h3 class="product-title">${p.title}</h3>
                <p class="product-price">$${p.price.toFixed(2)}</p>
                <a href="product-view.html?id=${p.id}" class="btn btn-accent mt-20 view-product-btn">View Product</a>
            `;
            productsGrid.appendChild(cardDiv);
        });
    }

    /* --- Price Filter Logic --- */

    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');
    const filterBtn = document.getElementById('filterBtn');
    
    if (priceRange && priceValue && filterBtn) {
        priceRange.addEventListener('input', () => {
            priceValue.textContent = priceRange.value;
        });

        filterBtn.addEventListener('click', () => {
            let maxPrice = parseFloat(priceRange.value);
            let productCards = document.querySelectorAll('.product-card');

            productCards.forEach(card => {
                let priceText = card.querySelector('.product-price').textContent;
                let price = parseFloat(priceText.replace('$', ''));
                if (price <= maxPrice) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    /* --- Dynamic Product Link Interceptor --- */
    // Instead of manually modifying 30+ links across 5 files, we intercept clicks globally
    document.querySelectorAll('.product-card a.btn').forEach(btn => {
        if(btn.getAttribute('href') === 'product-view.html' || btn.getAttribute('href') === 'product-view.html#') {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                let card = this.closest('.product-card');
                let title = card.querySelector('.product-title').textContent.trim();
                let product = productsDB.find(p => p.title === title);
                if(product) {
                    window.location.href = `product-view.html?id=${product.id}`;
                } else {
                    window.location.href = `product-view.html`;
                }
            });
        }
    });

});

/* --- Contact Form Validation with jQuery --- */
if(typeof jQuery !== 'undefined') {
    $(document).ready(function() {
        $('#contactForm').on('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            $('.error-msg').hide();
            $('.form-control').removeClass('error');

            const name = $('#name').val().trim();
            if(name === '') {
                $('#nameError').text('Name is required').show();
                $('#name').addClass('error');
                isValid = false;
            }

            const email = $('#email').val().trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if(email === '') {
                $('#emailError').text('Email is required').show();
                $('#email').addClass('error');
                isValid = false;
            } else if(!emailRegex.test(email)) {
                $('#emailError').text('Please enter a valid email address').show();
                $('#email').addClass('error');
                isValid = false;
            }

            const subject = $('#subject').val().trim();
            if(subject === '') {
                $('#subjectError').text('Subject is required').show();
                $('#subject').addClass('error');
                isValid = false;
            }

            const message = $('#message').val().trim();
            if(message === '') {
                $('#messageError').text('Message is required').show();
                $('#message').addClass('error');
                isValid = false;
            }

            if(isValid) {
                alert('Thank you! Your message has been sent successfully.');
                $(this).trigger('reset');
            }
        });
    });
}
