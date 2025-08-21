document.addEventListener('DOMContentLoaded', function() {
    // Sample book data with proper image URLs
    const books = [
        {
            id: 1,
            title: "The Great Gatsby",
            author: "F. Scott Fitzgerald",
            price: 12.99,
            condition: "good",
            category: "novel",
            image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
            description: "Classic novel in good condition with minimal wear. Some highlighting on a few pages but otherwise excellent condition.",
            seller: "Jane D.",
            rating: 4.5,
            edition: "First Edition"
        },
        {
            id: 2,
            title: "Calculus: Early Transcendentals",
            author: "James Stewart",
            price: 75.00,
            condition: "new",
            category: "textbook",
            image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
            description: "Brand new 8th edition with unused access code. Never opened, still in original shrink wrap.",
            seller: "Michael T.",
            rating: 4.8,
            edition: "8th Edition"
        },
        {
            id: 3,
            title: "Introduction to Algorithms",
            author: "Thomas H. Cormen",
            price: 45.99,
            condition: "like-new",
            category: "textbook",
            image: "https://images.unsplash.com/photo-1589998059171-988d887df646?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
            description: "Like new condition with no markings. Perfect for computer science students.",
            seller: "Alex B.",
            rating: 4.9,
            edition: "3rd Edition"
        },
        {
            id: 4,
            title: "To Kill a Mockingbird",
            author: "Harper Lee",
            price: 8.50,
            condition: "fair",
            category: "novel",
            image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
            description: "Fair condition with some wear on the cover. Pages are clean with minimal highlighting.",
            seller: "Sarah K.",
            rating: 4.2,
            edition: "Mass Market Paperback"
        },
        {
            id: 5,
            title: "Clean Code: A Handbook of Agile Software Craftsmanship",
            author: "Robert C. Martin",
            price: 32.50,
            condition: "good",
            category: "reference",
            image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
            description: "Good condition with some notes in pencil. Essential reading for software engineers.",
            seller: "David L.",
            rating: 4.7,
            edition: "1st Edition"
        },
        {
            id: 6,
            title: "Design Patterns: Elements of Reusable Object-Oriented Software",
            author: "Erich Gamma",
            price: 38.75,
            condition: "like-new",
            category: "reference",
            image: "https://images.unsplash.com/photo-1515098506762-79e138364d03?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
            description: "Like new condition with no markings. The classic Gang of Four book.",
            seller: "Emily R.",
            rating: 4.9,
            edition: "Hardcover"
        }
    ];

    // DOM Elements
    const booksGrid = document.getElementById('booksGrid');
    const sellBookBtn = document.getElementById('sellBookBtn');
    const sellBookModal = document.getElementById('sellBookModal');
    const bookDetailsModal = document.getElementById('bookDetailsModal');
    const closeButtons = document.querySelectorAll('.close');
    const sellBookForm = document.getElementById('sellBookForm');
    const bookSearch = document.getElementById('bookSearch');
    const categoryFilter = document.getElementById('categoryFilter');
    const priceFilter = document.getElementById('priceFilter');
    const conditionFilter = document.getElementById('conditionFilter');
    const prevPageBtn = document.getElementById('prevPage');
    const nextPageBtn = document.getElementById('nextPage');
    const pageIndicator = document.getElementById('pageIndicator');
    const imagePreview = document.getElementById('imagePreview');
    const bookImagesInput = document.getElementById('bookImages');

    // State
    let currentPage = 1;
    const booksPerPage = 8;
    let filteredBooks = [...books];

    // Initialize
    renderBooks();
    setupEventListeners();

    // Functions
    function renderBooks() {
        booksGrid.innerHTML = '';
        
        const startIndex = (currentPage - 1) * booksPerPage;
        const endIndex = startIndex + booksPerPage;
        const booksToDisplay = filteredBooks.slice(startIndex, endIndex);
        
        if (booksToDisplay.length === 0) {
            booksGrid.innerHTML = `
                <div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 2rem;">
                    <i class="fas fa-book-open" style="font-size: 3rem; color: var(--gray); margin-bottom: 1rem;"></i>
                    <h3>No books found matching your criteria</h3>
                    <p>Try adjusting your filters or search terms</p>
                </div>
            `;
            return;
        }
        
        booksToDisplay.forEach(book => {
            const bookCard = document.createElement('div');
            bookCard.className = 'book-card';
            bookCard.innerHTML = `
                <div class="book-image">
                    <img src="${book.image}" alt="${book.title}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1541963463532-d68292c34b19?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'">
                    <span class="book-badge">${book.category.toUpperCase()}</span>
                </div>
                <div class="book-details">
                    <h3 class="book-title">${book.title}</h3>
                    <p class="book-author">${book.author}</p>
                    <div class="book-meta">
                        <span class="book-price">$${book.price.toFixed(2)}</span>
                        <span class="book-condition">${formatCondition(book.condition)}</span>
                    </div>
                    <div class="book-actions">
                        <button class="btn outline-btn btn-sm view-details" data-id="${book.id}">Details</button>
                        <button class="btn primary-btn btn-sm buy-now" data-id="${book.id}">Buy Now</button>
                    </div>
                </div>
            `;
            booksGrid.appendChild(bookCard);
        });
        
        updatePagination();
    }

    function formatCondition(condition) {
        const conditions = {
            'new': 'New',
            'like-new': 'Like New',
            'good': 'Good',
            'fair': 'Fair'
        };
        return conditions[condition] || condition;
    }

    function updatePagination() {
        const totalPages = Math.ceil(filteredBooks.length / booksPerPage);
        pageIndicator.textContent = `Page ${currentPage} of ${totalPages}`;
        prevPageBtn.disabled = currentPage === 1;
        nextPageBtn.disabled = currentPage === totalPages || totalPages === 0;
    }

    function filterBooks() {
        const searchTerm = bookSearch.value.toLowerCase();
        const category = categoryFilter.value;
        const priceRange = priceFilter.value;
        const condition = conditionFilter.value;
        
        filteredBooks = books.filter(book => {
            // Search term filter
            const matchesSearch = book.title.toLowerCase().includes(searchTerm) || 
                                book.author.toLowerCase().includes(searchTerm);
            
            // Category filter
            const matchesCategory = category === 'all' || book.category === category;
            
            // Price filter
            let matchesPrice = true;
            if (priceRange !== 'all') {
                const [min, max] = priceRange.split('-');
                if (max) {
                    matchesPrice = book.price >= Number(min) && book.price <= Number(max);
                } else {
                    matchesPrice = book.price >= Number(min.replace('+', ''));
                }
            }
            
            // Condition filter
            const matchesCondition = condition === 'all' || book.condition === condition;
            
            return matchesSearch && matchesCategory && matchesPrice && matchesCondition;
        });
        
        currentPage = 1;
        renderBooks();
    }

    function showBookDetails(bookId) {
        const book = books.find(b => b.id === bookId);
        if (!book) return;
        
        const detailsContent = document.getElementById('bookDetailsContent');
        detailsContent.innerHTML = `
            <div class="book-details-image">
                <img src="${book.image}" alt="${book.title}" onerror="this.src='https://images.unsplash.com/photo-1541963463532-d68292c34b19?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'">
            </div>
            <div class="book-details-info">
                <h2>${book.title}</h2>
                <p class="book-details-author">by ${book.author}</p>
                <div class="book-details-meta">
                    <span class="book-details-price">$${book.price.toFixed(2)}</span>
                    <span class="book-details-condition">${formatCondition(book.condition)}</span>
                </div>
                ${book.edition ? `<p><strong>Edition:</strong> ${book.edition}</p>` : ''}
                <div class="book-details-description">
                    <h4>Description</h4>
                    <p>${book.description}</p>
                </div>
                <button class="btn primary-btn buy-now-details" data-id="${book.id}">
                    <i class="fas fa-shopping-cart"></i> Buy Now
                </button>
                <div class="seller-info">
                    <h4>Seller Information</h4>
                    <p><strong>Name:</strong> ${book.seller}</p>
                    <div class="seller-rating">
                        ${generateStarRating(book.rating)}
                        <span>${book.rating}/5.0</span>
                    </div>
                    <button class="btn outline-btn contact-seller" data-id="${book.id}">
                        <i class="fas fa-envelope"></i> Contact Seller
                    </button>
                </div>
            </div>
        `;
        
        bookDetailsModal.style.display = 'block';
    }

    function generateStarRating(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        let stars = '';
        
        for (let i = 1; i <= 5; i++) {
            if (i <= fullStars) {
                stars += '<i class="fas fa-star"></i>';
            } else if (i === fullStars + 1 && hasHalfStar) {
                stars += '<i class="fas fa-star-half-alt"></i>';
            } else {
                stars += '<i class="far fa-star"></i>';
            }
        }
        
        return stars;
    }

    function setupEventListeners() {
        // Modal controls
        sellBookBtn.addEventListener('click', () => {
            sellBookModal.style.display = 'block';
        });
        
        closeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                sellBookModal.style.display = 'none';
                bookDetailsModal.style.display = 'none';
            });
        });
        
        window.addEventListener('click', (e) => {
            if (e.target === sellBookModal) {
                sellBookModal.style.display = 'none';
            }
            if (e.target === bookDetailsModal) {
                bookDetailsModal.style.display = 'none';
            }
        });
        
        // Book actions (delegated events)
        booksGrid.addEventListener('click', (e) => {
            if (e.target.closest('.view-details')) {
                const bookId = parseInt(e.target.closest('.view-details').dataset.id);
                showBookDetails(bookId);
            }
            
            if (e.target.closest('.buy-now')) {
                const bookId = parseInt(e.target.closest('.buy-now').dataset.id);
                alert(`Buying book ID: ${bookId}\nThis would proceed to checkout in a real application`);
            }
        });
        
        document.addEventListener('click', (e) => {
            if (e.target.closest('.buy-now-details')) {
                const bookId = parseInt(e.target.closest('.buy-now-details').dataset.id);
                alert(`Buying book ID: ${bookId}\nThis would proceed to checkout in a real application`);
                bookDetailsModal.style.display = 'none';
            }
            
            if (e.target.closest('.contact-seller')) {
                const bookId = parseInt(e.target.closest('.contact-seller').dataset.id);
                alert(`Contacting seller for book ID: ${bookId}\nThis would open a messaging interface in a real application`);
            }
        });
        
        // Filters and search
        bookSearch.addEventListener('input', filterBooks);
        categoryFilter.addEventListener('change', filterBooks);
        priceFilter.addEventListener('change', filterBooks);
        conditionFilter.addEventListener('change', filterBooks);
        
        // Pagination
        prevPageBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                renderBooks();
            }
        });
        
        nextPageBtn.addEventListener('click', () => {
            const totalPages = Math.ceil(filteredBooks.length / booksPerPage);
            if (currentPage < totalPages) {
                currentPage++;
                renderBooks();
            }
        });
        
        // Sell book form
        sellBookForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Book listing submitted!\nIn a real app, this would save to your database');
            sellBookModal.style.display = 'none';
            sellBookForm.reset();
            imagePreview.innerHTML = '';
        });
        
        // Image preview for book upload
        bookImagesInput.addEventListener('change', () => {
            imagePreview.innerHTML = '';
            const files = bookImagesInput.files;
            
            if (files.length > 3) {
                alert('Maximum 3 images allowed');
                bookImagesInput.value = '';
                return;
            }
            
            for (let i = 0; i < Math.min(files.length, 3); i++) {
                const file = files[i];
                const reader = new FileReader();
                
                reader.onload = (e) => {
                    const img = document.createElement('img');
                    img.src = e.target.result;
                    img.className = 'preview-image';
                    imagePreview.appendChild(img);
                };
                
                reader.readAsDataURL(file);
            }
        });
    }
});