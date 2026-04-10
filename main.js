const myLibrary = [];

function Book(author, title, publicationYear, hasRead) {
    this.author = author;
    this.title = title;
    this.publicationYear = publicationYear;
    this.hasRead = hasRead;
}

function addBookToLibrary(bookObject) {
    if (bookObject instanceof Book) {
        myLibrary.push(bookObject);
    } else {
        throw new Error("You can add only Book objects to library");
    }
}