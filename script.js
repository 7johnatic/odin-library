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
    this.id = crypto.randomUUID();
}

Book.prototype.info = function() {
    return `${this.title} by ${this.author}, ${pages} pages`;
}

Book.prototype.toggleFinished = function() {
    console.log(this)
    const bookCard = document.querySelector(`[data-id="${this.id}"]`);
    console.log(bookCard===null);
    const haveRead = bookCard.querySelector(".haveRead");

    if (this.haveRead === true) {
        this.haveRead = false;
        haveRead.textContent = "Finished: No";
    } else {
        this.haveRead = true;
        haveRead.textContent = "Finished: Yes";
    }
}

function removeBookFromLibrary(book, book_id) {
    let index = myLibrary.indexOf(book); // remove from library
    if (index !== -1) {
        myLibrary.splice(index, 1);
    }

    // and also remove card element from front-end
    
    const bookCard = document.querySelector(`[data-id="${book_id}"]`);
    bookCard.remove();
}

function createBookCard(book, book_id, title, author, pages, haveRead) {
    const card = document.createElement("div");
    const cardTitle = document.createElement("h2");
    const cardAuthor = document.createElement("p");
    const cardPages = document.createElement("p");
    const cardHaveRead = document.createElement("p");
    const removeCardButton = document.createElement("button");
    const toggleFinishedButton = document.createElement("button");

    card.className = "card";
    card.dataset.id = book_id;
    cardTitle.className = "title";
    cardAuthor.className = "author";
    cardPages.className = "pages";
    cardHaveRead.className = "haveRead";
    removeCardButton.className = "remove-card-button";
    toggleFinishedButton.className = "toggle-finished-button";

    cardTitle.textContent = title;
    cardAuthor.textContent = `Author: ${author}`;
    cardPages.textContent = `Pages: ${pages}`;
    cardHaveRead.textContent = haveRead === true ? 'Finished: Yes' : 'Finished: No';
    removeCardButton.textContent = "Remove";
    toggleFinishedButton.textContent = "Toggle Finished Status";

    removeCardButton.addEventListener("click", () => {
        removeBookFromLibrary(book, book_id);
    });

    toggleFinishedButton.addEventListener("click", () => {
        book.toggleFinished();
    });

    card.append(cardTitle, cardAuthor, cardPages, cardHaveRead, removeCardButton, toggleFinishedButton);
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

    myLibrary.push(book);
    createBookCard(book, book_id, data.title, data.author, data.pages, haveRead);

    newBookDialog.close();
    newBookForm.reset();
}

newBookButton.addEventListener("click", openBookCreationModal);
closeDialogButton.addEventListener("click", closeBookCreationModal);
newBookForm.addEventListener("submit", createBookFromModal);

displayBooks();