// Sample product data with real external links
const products = [
    {
        id: 1,
        title: "Apple iPhone 15 Pro Max 256GB Natural Titanium",
        category: "electronics",
        price: 1199.00,
        originalPrice: 1399.00,
        discount: 14,
        rating: 4.8,
        reviews: 2341,
        image: "https://via.placeholder.com/300x300/1a1a1a/dc2626?text=iPhone+15+Pro",
        retailer: "Amazon",
        retailerUrl: "https://www.amazon.com",
        dealUrl: "https://www.amazon.com/s?k=iphone+15+pro+max",
        isFlashDeal: true
    },
    {
        id: 2,
        title: "Samsung 65\" Class S90C OLED 4K Smart TV",
        category: "electronics",
        price: 1599.99,
        originalPrice: 2499.99,
        discount: 36,
        rating: 4.7,
        reviews: 892,
        image: "https://via.placeholder.com/300x300/1a1a1a/dc2626?text=Samsung+TV",
        retailer: "Best Buy",
        retailerUrl: "https://www.bestbuy.com",
        dealUrl: "https://www.bestbuy.com/site/searchpage.jsp?st=samsung+oled+tv",
        isFlashDeal: true
    },
    {
        id: 3,
        title: "Sony WH-1000XM5 Wireless Noise Canceling Headphones",
        category: "electronics",
        price: 299.99,
        originalPrice: 399.99,
        discount: 25,
        rating: 4.6,
        reviews: 4521,
        image: "https://via.placeholder.com/300x300/1a1a1a/dc2626?text=Sony+Headphones",
        retailer: "Target",
        retailerUrl: "https://www.target.com",
        dealUrl: "https://www.target.com/s?searchTerm=sony+wh1000xm5",
        isFlashDeal: false
    },
    {
        id: 4,
        title: "Nike Air Max 270 React Men's Shoes",
        category: "fashion",
        price: 89.97,
        originalPrice: 150.00,
        discount: 40,
        rating: 4.4,
        reviews: 1234,
        image: "https://via.placeholder.com/300x300/1a1a1a/dc2626?text=Nike+Shoes",
        retailer: "Nike",
        retailerUrl: "https://www.nike.com",
        dealUrl: "https://www.nike.com/w/air-max-270-shoes",
        isFlashDeal: true
    },
    {
        id: 5,
        title: "Levi's Men's 511 Slim Jeans",
        category: "fashion",
        price: 39.99,
        originalPrice: 69.50,
        discount: 42,
        rating: 4.3,
        reviews: 3421,
        image: "https://via.placeholder.com/300x300/1a1a1a/dc2626?text=Levis+Jeans",
        retailer: "Macy's",
        retailerUrl: "https://www.macys.com",
        dealUrl: "https://www.macys.com/shop/search?keyword=levis+511",
        isFlashDeal: false
    },
    {
        id: 6,
        title: "Instant Pot Duo 7-in-1 Electric Pressure Cooker",
        category: "home",
        price: 59.00,
        originalPrice: 89.95,
        discount: 34,
        rating: 4.5,
        reviews: 8923,
        image: "https://via.placeholder.com/300x300/1a1a1a/dc2626?text=Instant+Pot",
        retailer: "Walmart",
        retailerUrl: "https://www.walmart.com",
        dealUrl: "https://www.walmart.com/search?q=instant+pot+duo",
        isFlashDeal: true
    },
    {
        id: 7,
        title: "Dyson V15 Detect Absolute Vacuum Cleaner",
        category: "home",
        price: 549.99,
        originalPrice: 749.99,
        discount: 27,
        rating: 4.7,
        reviews: 1892,
        image: "https://via.placeholder.com/300x300/1a1a1a/dc2626?text=Dyson+Vacuum",
        retailer: "Home Depot",
        retailerUrl: "https://www.homedepot.com",
        dealUrl: "https://www.homedepot.com/s/dyson%2520v15",
        isFlashDeal: false
    },
    {
        id: 8,
        title: "YETI Rambler 30oz Tumbler with MagSlider Lid",
        category: "sports",
        price: 27.98,
        originalPrice: 38.00,
        discount: 26,
        rating: 4.8,
        reviews: 5421,
        image: "https://via.placeholder.com/300x300/1a1a1a/dc2626?text=YETI+Tumbler",
        retailer: "Dick's Sporting",
        retailerUrl: "https://www.dickssportinggoods.com",
        dealUrl: "https://www.dickssportinggoods.com/search/SearchDisplay?searchTerm=yeti+rambler",
        isFlashDeal: false
    },
    {
        id: 9,
        title: "Apple MacBook Air M2 13.6\" Laptop",
        category: "electronics",
        price: 999.00,
        originalPrice: 1199.00,
        discount: 17,
        rating: 4.9,
        reviews: 3241,
        image: "https://via.placeholder.com/300x300/1a1a1a/dc2626?text=MacBook+Air",
        retailer: "Apple",
        retailerUrl: "https://www.apple.com",
        dealUrl: "https://www.apple.com/macbook-air",
        isFlashDeal: true
    },
    {
        id: 10,
        title: "Adidas Ultraboost 22 Running Shoes",
        category: "fashion",
        price: 95.97,
        originalPrice: 190.00,
        discount: 50,
        rating: 4.5,
        reviews: 2134,
        image: "https://via.placeholder.com/300x300/1a1a1a/dc2626?text=Adidas+Shoes",
        retailer: "Adidas",
        retailerUrl: "https://www.adidas.com",
        dealUrl: "https://www.adidas.com/us/search?q=ultraboost",
        isFlashDeal: true
    },
    {
        id: 11,
        title: "KitchenAid Artisan Stand Mixer 5-Qt",
        category: "home",
        price: 279.99,
        originalPrice: 429.99,
        discount: 35,
        rating: 4.8,
        reviews: 6721,
        image: "https://via.placeholder.com/300x300/1a1a1a/dc2626?text=KitchenAid+Mixer",
        retailer: "Williams Sonoma",
        retailerUrl: "https://www.williams-sonoma.com",
        dealUrl: "https://www.williams-sonoma.com/search/results.html?words=kitchenaid+mixer",
        isFlashDeal: false
    },
    {
        id: 12,
        title: "Fitbit Charge 6 Fitness Tracker",
        category: "sports",
        price: 99.95,
        originalPrice: 159.95,
        discount: 38,
        rating: 4.2,
        reviews: 3892,
        image: "https://via.placeholder.com/300x300/1a1a1a/dc2626?text=Fitbit+Charge",
        retailer: "Fitbit",
        retailerUrl: "https://www.fitbit.com",
        dealUrl: "https://www.fitbit.com/global/us/products/trackers/charge6",
        isFlashDeal: true
    },
    {
        id: 13,
        title: "Canon EOS R6 Mark II Mirrorless Camera",
        category: "electronics",
        price: 2299.00,
        originalPrice: 2499.00,
        discount: 8,
        rating: 4.7,
        reviews: 892,
        image: "https://via.placeholder.com/300x300/1a1a1a/dc2626?text=Canon+Camera",
        retailer: "B&H Photo",
        retailerUrl: "https://www.bhphotovideo.com",
        dealUrl: "https://www.bhphotovideo.com/c/search?q=canon%20eos%20r6%20mark%20ii",
        isFlashDeal: false
    },
    {
        id: 14,
        title: "North Face Venture 2 Waterproof Jacket",
        category: "fashion",
        price: 59.00,
        originalPrice: 99.00,
        discount: 40,
        rating: 4.4,
        reviews: 2341,
        image: "https://via.placeholder.com/300x300/1a1a1a/dc2626?text=North+Face+Jacket",
        retailer: "REI",
        retailerUrl: "https://www.rei.com",
        dealUrl: "https://www.rei.com/search?q=north+face+venture",
        isFlashDeal: true
    },
    {
        id: 15,
        title: "Ninja Foodi 9-in-1 Pressure Cooker Air Fryer",
        category: "home",
        price: 149.99,
        originalPrice: 229.99,
        discount: 35,
        rating: 4.6,
        reviews: 4521,
        image: "https://via.placeholder.com/300x300/1a1a1a/dc2626?text=Ninja+Foodi",
        retailer: "Bed Bath & Beyond",
        retailerUrl: "https://www.bedbathandbeyond.com",
        dealUrl: "https://www.bedbathandbeyond.com/store/s/ninja-foodi",
        isFlashDeal: false
    },
    {
        id: 16,
        title: "Bowflex SelectTech 552 Adjustable Dumbbells",
        category: "sports",
        price: 379.00,
        originalPrice: 549.00,
        discount: 31,
        rating: 4.5,
        reviews: 3421,
        image: "https://via.placeholder.com/300x300/1a1a1a/dc2626?text=Bowflex+Dumbbells",
        retailer: "Bowflex",
        retailerUrl: "https://www.bowflex.com",
        dealUrl: "https://www.bowflex.com/selecttech/552/100131.html",
        isFlashDeal: true
    },
    {
        id: 17,
        title: "iPad Pro 12.9\" M2 WiFi 128GB",
        category: "electronics",
        price: 999.00,
        originalPrice: 1099.00,
        discount: 9,
        rating: 4.8,
        reviews: 1923,
        image: "https://via.placeholder.com/300x300/1a1a1a/dc2626?text=iPad+Pro",
        retailer: "Costco",
        retailerUrl: "https://www.costco.com",
        dealUrl: "https://www.costco.com/CatalogSearch?keyword=ipad+pro",
        isFlashDeal: false
    },
    {
        id: 18,
        title: "Columbia Flash Forward Windbreaker",
        category: "fashion",
        price: 34.98,
        originalPrice: 60.00,
        discount: 42,
        rating: 4.3,
        reviews: 1234,
        image: "https://via.placeholder.com/300x300/1a1a1a/dc2626?text=Columbia+Jacket",
        retailer: "Columbia",
        retailerUrl: "https://www.columbia.com",
        dealUrl: "https://www.columbia.com/search?q=windbreaker",
        isFlashDeal: false
    },
    {
        id: 19,
        title: "Roomba i7+ Robot Vacuum with Automatic Dirt Disposal",
        category: "home",
        price: 599.99,
        originalPrice: 799.99,
        discount: 25,
        rating: 4.4,
        reviews: 5621,
        image: "https://via.placeholder.com/300x300/1a1a1a/dc2626?text=Roomba+i7",
        retailer: "iRobot",
        retailerUrl: "https://www.irobot.com",
        dealUrl: "https://www.irobot.com/roomba-i7-plus",
        isFlashDeal: true
    },
    {
        id: 20,
        title: "Peloton Original Exercise Bike",
        category: "sports",
        price: 1145.00,
        originalPrice: 1445.00,
        discount: 21,
        rating: 4.6,
        reviews: 8923,
        image: "https://via.placeholder.com/300x300/1a1a1a/dc2626?text=Peloton+Bike",
        retailer: "Peloton",
        retailerUrl: "https://www.onepeloton.com",
        dealUrl: "https://www.onepeloton.com/bike/original",
        isFlashDeal: false
    }
];

// Keep track of displayed products
let displayedProducts = 8;
let currentCategory = 'all';
let currentSort = 'featured';
let searchQuery = '';

// Function to create product card HTML
function createProductCard(product) {
    const stars = generateStars(product.rating);
    
    return `
        <div class="product-card fade-in" onclick="redirectToDeaI(${product.id})">
            ${product.discount > 0 ? `<div class="discount-badge">-${product.discount}% OFF</div>` : ''}
            <img src="${product.image}" alt="${product.title}" class="product-image">
            <div class="product-info">
                <div class="product-title">${product.title}</div>
                <div class="product-rating">
                    <span class="stars">${stars}</span>
                    <span class="rating-count">(${product.reviews.toLocaleString()})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">$${product.price.toFixed(2)}</span>
                    ${product.originalPrice > product.price ? 
                        `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                </div>
                <div class="retailer-info">
                    <span class="retailer-name">Available at ${product.retailer}</span>
                </div>
                <button class="view-deal-btn" onclick="event.stopPropagation(); redirectToDeaI(${product.id})">
                    View Deal <i class="fas fa-external-link-alt"></i>
                </button>
            </div>
        </div>
    `;
}

// Generate star rating HTML
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Redirect to external deal
function redirectToDeaI(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        // Open deal in new tab
        window.open(product.dealUrl, '_blank');
    }
}

// Load products into grid
function loadProducts(start = 0, count = 8) {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    let filteredProducts = products;
    
    // Apply category filter
    if (currentCategory !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === currentCategory);
    }
    
    // Apply search filter
    if (searchQuery) {
        filteredProducts = filteredProducts.filter(p => 
            p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.retailer.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }
    
    // Apply sorting
    filteredProducts = sortProducts(filteredProducts, currentSort);
    
    // Get products to display
    const productsToShow = filteredProducts.slice(start, start + count);
    
    // Generate HTML
    let html = '';
    productsToShow.forEach(product => {
        html += createProductCard(product);
    });
    
    // Add to grid
    if (start === 0) {
        productsGrid.innerHTML = html;
    } else {
        productsGrid.innerHTML += html;
    }
    
    // Update load more button visibility
    const loadMoreBtn = document.querySelector('.load-more-btn');
    if (loadMoreBtn) {
        if (start + count >= filteredProducts.length) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'inline-block';
        }
    }
}

// Load flash deals
function loadFlashDeals() {
    const flashDealsGrid = document.getElementById('flashDeals');
    if (!flashDealsGrid) return;
    
    const flashDeals = products.filter(p => p.isFlashDeal).slice(0, 4);
    let html = '';
    
    flashDeals.forEach(product => {
        html += createProductCard(product);
    });
    
    flashDealsGrid.innerHTML = html;
}

// Sort products
function sortProducts(productsArray, sortType) {
    const sorted = [...productsArray];
    
    switch (sortType) {
        case 'price-low':
            return sorted.sort((a, b) => a.price - b.price);
        case 'price-high':
            return sorted.sort((a, b) => b.price - a.price);
        case 'discount':
            return sorted.sort((a, b) => b.discount - a.discount);
        case 'featured':
        default:
            return sorted.sort((a, b) => b.rating - a.rating);
    }
}

// Handle sorting change
function sortProductsHandler(sortValue) {
    currentSort = sortValue;
    displayedProducts = 8;
    loadProducts(0, displayedProducts);
}

// Load more products
function loadMoreProducts() {
    loadProducts(displayedProducts, 8);
    displayedProducts += 8;
}

// Filter by category
function filterByCategory(category) {
    currentCategory = category;
    displayedProducts = 8;
    loadProducts(0, displayedProducts);
    
    // Scroll to products section
    document.querySelector('.products-section').scrollIntoView({ behavior: 'smooth' });
}

// Search products
function searchProducts() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchQuery = searchInput.value;
        displayedProducts = 8;
        loadProducts(0, displayedProducts);
        
        // Scroll to products section if there's a search
        if (searchQuery) {
            document.querySelector('.products-section').scrollIntoView({ behavior: 'smooth' });
        }
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    loadProducts(0, displayedProducts);
    loadFlashDeals();
});

// Export functions for use in other scripts
window.sortProducts = sortProductsHandler;
window.loadMoreProducts = loadMoreProducts;
window.filterByCategory = filterByCategory;
window.searchProducts = searchProducts;
window.redirectToDeaI = redirectToDeaI;