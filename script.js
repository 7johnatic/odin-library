const myLibrary = [];
const container = document.querySelector(".books-container");
const newBookButton = document.querySelector(".new-book-button");
const newBookDialog = document.querySelector("#new-book-dialog");
const newBookForm = document.querySelector("#new-book-dialog form")
const closeDialogButton = document.querySelector(".close-dialog");
const createBookButton = document.querySelector(".create-book-button")

function Book(title, author, pages, haveRead) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.haveRead = haveRead;
    this.info = function () {
        return `${this.title} by ${this.author}, ${pages} pages`
    }
    this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author, pages, haveRead) {
    const book = new Book(title, author, pages, haveRead);
    myLibrary.push(book);
}

function removeBookFromLibrary(book_id) {
    const selectedBook = myLibrary.find(book => book.id === book_id);
    myLibrary.forEach(book => {
        if (book.id === book_id) {
            delete book.id;
        }
    })
}

//addBookToLibrary("Babel", "R.F. Kuang", 544, false);
//addBookToLibrary("The Immortal Life of Henrietta Lacks", "Rebecca Skloot", 369, true);
//addBookToLibrary("Harry Potter and the Goblet of Fire", "J.K. Rowling", 734, true);

function createBookCard(book_id, title, author, pages, haveRead) {
    const card = document.createElement("div");
    const cardTitle = document.createElement("h2");
    const cardAuthor = document.createElement("p");
    const cardPages = document.createElement("p");
    const cardHaveRead = document.createElement("p");
    const removeCardButton = document.createElement("button");

    card.className = "card";
    card.dataset.id = book_id;
    cardTitle.className = "title";
    cardAuthor.className = "author";
    cardPages.className = "pages";
    cardHaveRead.className = "haveRead";
    removeCardButton.className = "remove-card-button";

    cardTitle.textContent = title;
    cardAuthor.textContent = `Author: ${author}`;
    cardPages.textContent = `Pages: ${pages}`;
    cardHaveRead.textContent = haveRead == true ? 'Finished: Yes' : 'Finished: No';

    card.append(cardTitle, cardAuthor, cardPages, cardHaveRead);
    container.append(card);
}

function displayBooks() {
    for (const book of myLibrary) {
        createBookCard(book.title, book.author, book.pages, book.haveRead)
    }
}

function openBookCreationModal() {
    newBookDialog.showModal();
}

function closeBookCreationModal() {
    event.preventDefault();
    newBookDialog.close();
}

function createBookFromModal(event) {
    event.preventDefault();

    const formData = new FormData(newBookForm);
    const data = Object.fromEntries(formData);
    const haveRead = data.finished === "on" ? true : false;

    const book = new Book(data.title, data.author, data.pages, haveRead);
    const book_id = book.id;
    createBookCard(book_id, data.title, data.author, data.pages, haveRead);

    newBookDialog.close();
    newBookForm.reset();
}

newBookButton.addEventListener("click", openBookCreationModal);
closeDialogButton.addEventListener("click", closeBookCreationModal);
newBookForm.addEventListener("submit", createBookFromModal);

displayBooks();