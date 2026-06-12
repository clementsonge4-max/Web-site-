// Sample book data
const booksData = [
    {
        id: 1,
        title: 'The Midnight Library',
        author: 'Matt Haig',
        price: 18.99,
        category: 'fiction',
        image: 'https://images.unsplash.com/photo-1543002588-d83cedbc4d60?w=300&h=400&fit=crop'
    },
    {
        id: 2,
        title: 'Project Hail Mary',
        author: 'Andy Weir',
        price: 17.99,
        category: 'scifi',
        image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=300&h=400&fit=crop'
    },
    {
        id: 3,
        title: 'Educated',
        author: 'Tara Westover',
        price: 19.99,
        category: 'biography',
        image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300&h=400&fit=crop'
    },
    {
        id: 4,
        title: 'The Starless Sea',
        author: 'Erin Morgenstern',
        price: 20.99,
        category: 'fantasy',
        image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=300&h=400&fit=crop'
    },
    {
        id: 5,
        title: 'It Ends with Us',
        author: 'Colleen Hoover',
        price: 16.99,
        category: 'fiction',
        image: 'https://images.unsplash.com/photo-1495446815901-a7297e3ffe02?w=300&h=400&fit=crop'
    },
    {
        id: 6,
        title: 'The Silent Patient',
        author: 'Alex Michaelides',
        price: 17.99,
        category: 'mystery',
        image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=300&h=400&fit=crop'
    },
    {
        id: 7,
        title: 'Dune',
        author: 'Frank Herbert',
        price: 18.99,
        category: 'scifi',
        image: 'https://images.unsplash.com/photo-1543002588-d83cedbc4d60?w=300&h=400&fit=crop'
    },
    {
        id: 8,
        title: 'Atomic Habits',
        author: 'James Clear',
        price: 16.99,
        category: 'self-help',
        image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300&h=400&fit=crop'
    },
    {
        id: 9,
        title: 'The Name of the Wind',
        author: 'Patrick Rothfuss',
        price: 19.99,
        category: 'fantasy',
        image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=300&h=400&fit=crop'
    },
    {
        id: 10,
        title: 'Sapiens',
        author: 'Yuval Noah Harari',
        price: 18.99,
        category: 'biography',
        image: 'https://images.unsplash.com/photo-1495446815901-a7297e3ffe02?w=300&h=400&fit=crop'
    },
    {
        id: 11,
        title: 'Gone Girl',
        author: 'Gillian Flynn',
        price: 15.99,
        category: 'mystery',
        image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=300&h=400&fit=crop'
    },
    {
        id: 12,
        title: 'Mindset',
        author: 'Carol S. Dweck',
        price: 17.99,
        category: 'self-help',
        image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300&h=400&fit=crop'
    }
];

let filteredBooks = [...booksData];

// Initialize catalog
document.addEventListener('DOMContentLoaded', function() {
    displayBooks();
    setupFilters();
});

// Display books
function displayBooks() {
    const booksGrid = document.getElementById('booksGrid');
    const noResults = document.getElementById('noResults');
    
    if (!booksGrid) return;
    
    booksGrid.innerHTML = '';
    
    if (filteredBooks.length === 0) {
        noResults.style.display = 'block';
        return;
    }
    
    noResults.style.display = 'none';
    
    filteredBooks.forEach(book => {
        const bookCard = document.createElement('div');
        bookCard.className = 'book-card';
        bookCard.innerHTML = `
            <div class="book-image">
                <img src="${book.image}" alt="${book.title}">
                <span class="badge">${book.category.charAt(0).toUpperCase() + book.category.slice(1)}</span>
            </div>
            <div class="book-info">
                <h3>${book.title}</h3>
                <p class="author">${book.author}</p>
                <p class="description">Discover a captivating read</p>
                <div class="book-footer">
                    <span class="price">$${book.price.toFixed(2)}</span>
                    <button class="btn btn-add-cart" onclick="addToCart('${book.title}', ${book.price})">
                        <i class="fas fa-shopping-cart"></i> Add
                    </button>
                </div>
            </div>
        `;
        booksGrid.appendChild(bookCard);
    });
}

// Setup filters
function setupFilters() {
    const searchInput = document.getElementById('searchInput');
    const categoryRadios = document.querySelectorAll('input[name="category"]');
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');
    const sortSelect = document.getElementById('sortSelect');
    
    if (searchInput) {
        searchInput.addEventListener('input', filterBooks);
    }
    
    categoryRadios.forEach(radio => {
        radio.addEventListener('change', filterBooks);
    });
    
    if (priceRange) {
        priceRange.addEventListener('input', function() {
            priceValue.textContent = this.value;
            filterBooks();
        });
    }
    
    if (sortSelect) {
        sortSelect.addEventListener('change', sortBooks);
    }
}

// Filter books
function filterBooks() {
    const searchInput = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const selectedCategory = document.querySelector('input[name="category"]:checked')?.value || 'all';
    const maxPrice = parseFloat(document.getElementById('priceRange')?.value || 50);
    
    filteredBooks = booksData.filter(book => {
        const matchSearch = book.title.toLowerCase().includes(searchInput) || 
                          book.author.toLowerCase().includes(searchInput);
        const matchCategory = selectedCategory === 'all' || book.category === selectedCategory;
        const matchPrice = book.price <= maxPrice;
        
        return matchSearch && matchCategory && matchPrice;
    });
    
    displayBooks();
}

// Sort books
function sortBooks() {
    const sortValue = document.getElementById('sortSelect').value;
    
    switch(sortValue) {
        case 'price-low':
            filteredBooks.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredBooks.sort((a, b) => b.price - a.price);
            break;
        case 'title':
            filteredBooks.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case 'newest':
            filteredBooks.sort((a, b) => b.id - a.id);
            break;
    }
    
    displayBooks();
}