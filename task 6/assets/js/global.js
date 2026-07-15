const buttons = document.querySelectorAll('.nav-btn');
const storeBtn= buttons[0];
const adminBtn= buttons[1];
storeBtn.addEventListener('click' , () =>
{
    adminBtn.classList.remove('active-button')
    storeBtn.classList.add('active-button')
    window.location.href = 'index.html'
})
adminBtn.addEventListener('click' , () =>
{
    storeBtn.classList.remove('active-button')
    adminBtn.classList.add('active-button')
    window.location.href = 'admin.html'
})
/*
const booksData = [
    { title: "The Great Gatsby", category: "Classics" },
    { title: "To Kill a Mockingbird", category: "Classics" },
    { title: "Dune", category: "Fiction" },
    { title: "Atomic Habits", category: "Self-Help" },
    { title: "A Brief History of Time", category: "Science" },
    { title: "The Hobbit", category: "Fantasy" },
    { title: "Sapiens", category: "History" }
];
const booksGrid = document.getElementById('booksGrid');
const searchInput = document.getElementById('searchInput');
const buttons = document.querySelectorAll('.btn-Groub');
const sortSelect = document.getElementById('sortSelect')
let currentCategory = "All";
let searchQuery = "";
function displayBooks(books) {
    booksGrid.innerHTML = ""; // مسح الكتب القديمة أولاً
    
    if (books.length === 0) {
        booksGrid.innerHTML = "<p>No books found.</p>";
        return;
    }

    books.forEach(book => {
        const bookCard = document.createElement('div');
        bookCard.classList.add('book-card');
        bookCard.innerHTML = `
            <h3>${book.title}</h3>
            <span class="tag">${book.category}</span>
        `;
        booksGrid.appendChild(bookCard);
    });
}
function filterAndSortBooks(){
    let filtered = booksData.filter(book => {
        const matchesCategory = (currentCategory === "All" || book.category === currentCategory);
        const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });
        if (sortSelect.value === "az") {
        filtered.sort((a, b) => a.title.localeCompare(b.title));
    }
        displayBooks(filtered);
}
categoryButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        categoryButtons.forEach(btn => btn.classList.remove('active-btn'));
        e.target.classList.add('active-btn');
        currentCategory = event.target.getAttribute('data-category');
        filterAndSortBooks();
    });
});
searchInput.addEventListener('input', (event) => {
    searchQuery = event.target.value;
    filterAndSortBooks();
});
sortSelect.addEventListener('change', () => {
    filterAndSortBooks();
});
displayBooks(booksData);*/
