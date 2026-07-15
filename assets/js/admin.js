const tbody = document.getElementById("booksTableBody");
const addBookForm = document.querySelector("form");

const defaultBooks = [
    { id: 1, name: "The Little Prince", author: "Antoine de Saint-Exupéry", price: 9.50, category: "Classics", image: "" },
    { id: 2, name: "Atomic Habits", author: "James Clear", price: 16.00, category: "Self-Help", image: "" },
    { id: 3, name: "A Brief History of Time", author: "Stephen Hawking", price: 18.50, category: "Science", image: "" },
    { id: 4, name: "The Subtle Art of Not Giving", author: "Mark Manson", price: 15.25, category: "Self-Help", image: "" },
    { id: 5, name: "Season of Migration to the North", author: "Tayeb Salih", price: 12.75, category: "Fantasy", image: "" },
    { id: 6, name: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari", price: 15.00, category: "History", image: "" },
    { id: 7, name: "The Night Circus", author: "Erin Morgenstern", price: 13.40, category: "Fantasy", image: "" }
];

const categories = ["Classics", "Self-Help", "Science", "Fantasy", "History"];

let books = JSON.parse(localStorage.getItem("books")) || defaultBooks;
let lastId = parseInt(localStorage.getItem("lastId")) || books.length;

const setupGenreOptions = () => {
    const genreSelect = document.getElementById("genre");
    if (genreSelect) {
        genreSelect.innerHTML = "";
        categories.forEach(cat => {
            genreSelect.innerHTML += `<option value="${cat}">${cat}</option>`;
        });
    }
};

const read = () => {
    tbody.innerHTML = "";

    books.forEach(book => {
        const bookImg = book.image ? `<img src="${book.image}" alt="${book.name}" class="book-cover-img">` : "<span class='no-cover'>No Cover</span>";
        
        tbody.innerHTML += `
            <tr class="${book.category}">
                <td class="title-cell">
                    <span class="book-title-text">${book.name}</span>
                    <form id="editForm-${book.id}" class="inline-edit-form hidden" onsubmit="editName(${book.id}, event)">
                        <input type="text" id="inputNewName-${book.id}" value="${book.name}" required>
                        <button type="submit" class="btn-save">حفظ</button>
                    </form>
                </td>
                <td>${bookImg}</td>
                <td><span class="status-badge">${book.category}</span></td>
                <td class="price-text">$${book.price.toFixed(2)}</td>
                <td>
                    <div class="action-buttons">
                        <button onclick="editStatus(${book.id})" class="btn-action btn-status" title="change category">
                            <i class="fa-solid fa-folder-open"></i>
                        </button>
                        <button onclick="handleEditName(${book.id})" class="btn-action btn-edit" title="modify">
                            <i class="fa-solid fa-pen-to-square"></i>
                        </button>
                        <button onclick="deleteBook(${book.id})" class="btn-action btn-delete" title="delete">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });
};

addBookForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("title").value;
    const author = document.getElementById("Authorname").value;
    const price = document.getElementById("price").value;
    const categoryValue = document.getElementById("genre").value;
    const imageURL = document.getElementById("website").value;

    lastId++;
    let newBook = {
        id: lastId,
        name: name,
        author: author,
        price: parseFloat(price) || 0,
        category: categoryValue,
        image: imageURL
    };

    books[books.length] = newBook;
    saveToStorage();
    read();

    addBookForm.reset();
});

const editStatus = (id) => {
    for (let i = 0; i < books.length; i++) {
        if (books[i].id == id) {
            let currentIndex = categories.indexOf(books[i].category);
            let nextIndex = (currentIndex + 1) % categories.length;
            books[i].category = categories[nextIndex];
            break;
        }
    }
    saveToStorage();
    read();
};

const handleEditName = (id) => {
    const editForm = document.getElementById(`editForm-${id}`);
    if (editForm) {
        editForm.classList.toggle("hidden");
    }
};

const editName = (id, event) => {
    event.preventDefault();
    const inputNewName = document.getElementById(`inputNewName-${id}`);
    const newName = inputNewName.value;

    for (let i = 0; i < books.length; i++) {
        if (books[i].id == id) {
            books[i].name = newName;
            break;
        }
    }
    saveToStorage();
    read();
};

const deleteBook = (id) => {
    let booksArray = [];
    for (let i = 0; i < books.length; i++) {
        if (books[i].id == id) {
            continue;
        }
        booksArray[booksArray.length] = books[i];
    }
    books = booksArray;
    saveToStorage();
    read();
};

const saveToStorage = () => {
    localStorage.setItem("books", JSON.stringify(books));
    localStorage.setItem("lastId", lastId.toString());
};

setupGenreOptions();
read();