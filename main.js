const myLibrary = [];

function Book(author, title, publicationYear, hasRead) {
    this.author = author;
    this.title = title;
    this.publicationYear = publicationYear;
    this.hasRead = hasRead;
    this.id = crypto.randomUUID();
}

function addBookToLibrary(bookObject) {
    if (bookObject instanceof Book) {
        myLibrary.push(bookObject);
    } else {
        throw new Error("You can add only Book objects to library");
    }
}

const addButton = document.querySelector(".add-button");
const favDialog = document.getElementById("favDialog");

addButton.addEventListener("click", () => {
    favDialog.showModal();
});

const formAddButton = document.getElementById("form-button");

formAddButton.addEventListener("click", () => {
    let author = document.getElementById("author").value;
    let title = document.getElementById("title").value;
    let year = document.getElementById("year").value;
    let hasRead = document.getElementById("hasRead").value;

    if (hasRead === "on") {
        hasRead = true;
    } else {
        hasRead = false;
    }

    const book = new Book(author, title, year, hasRead);
    addBookToLibrary(book);
    loopLibrary();
});

const bodyContainer = document.querySelector(".body-container");

function loopLibrary() {
    let book = undefined;
    bodyContainer.innerText = "";

    for (let i = 0; i < myLibrary.length; i++) {
        book = myLibrary[i];

        const bookCard = document.createElement("div");
        bodyContainer.appendChild(bookCard);
        bookCard.classList.add("book-card");

        const authorText = document.createElement("p");
        authorText.innerText = book.author;

        const titleText = document.createElement("p");
        titleText.innerText = book.title;

        const yearText = document.createElement("p");
        yearText.innerText = book.publicationYear;

        const hasReadText = document.createElement("p");
        hasReadText.innerText = book.hasRead;

        bookCard.appendChild(authorText);
        bookCard.appendChild(titleText);
        bookCard.appendChild(yearText);
        bookCard.appendChild(hasReadText);

        bodyContainer.appendChild(bookCard);
    }
}