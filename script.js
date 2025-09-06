const myLibrary = [];

function Book(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author, pages, read) {
    myLibrary.push(new Book(title, author, pages, read))
}


table = document.querySelector('.libData');

function displayBooks() {
    
    table.innerHTML = ''
    myLibrary.forEach(entry => {
        if (entry != undefined) {
            const row = document.createElement('tr')

            let bookTitle = document.createElement('td')
            bookTitle.innerText = entry.title
            row.appendChild(bookTitle)

            let bookAuthor = document.createElement('td')
            bookAuthor.innerText = entry.author
            row.appendChild(bookAuthor)

            let bookPages = document.createElement('td')
            bookPages.innerText = entry.pages
            row.appendChild(bookPages)
            
            let bookStatus = document.createElement('button')
            let bookRead = document.createElement('td')
            bookRead.innerText = entry.read
            bookRead.classList = 'bookRead'
            row.appendChild(bookRead)

            let bookID = document.createElement('td')
            bookID.innerText = entry.id
            row.appendChild(bookID)

            let removeButtonCell = document.createElement('td')
            let removeButton = document.createElement('button')
            removeButtonCell.classList = 'remove-button-cell'
            removeButton.classList = 'remove-button'
            removeButton.innerText = 'X'
            removeButtonCell.appendChild(removeButton)


            row.appendChild(removeButtonCell)
            row.setAttribute('data-id', entry.id)

            table.appendChild(row)
        }
    })
}

function removeBook(bookToRemoveID) {
    let count = 0
    myLibrary.forEach(entry => {
        if (entry != undefined) {
            if (entry.id == bookToRemoveID) {
                myLibrary.splice(count, 1)
                return
            }
        }
        count+=1
    });
}

function toggleRead(bookToToggleID) {
    let count = 0
    myLibrary.forEach(entry => {
        if (entry.id == bookToToggleID) {
            if (entry.read == true) {
                myLibrary[count].read = false
            }
            else if (entry.read == false) {
                myLibrary[count].read = true
            }
        }
        count+=1
    })
}


addBookToLibrary('Harry Potter', 'J.K. Rowling', 200, true)
addBookToLibrary('Matilda', 'Enid Blyton', 170, false)

displayBooks()

console.log(myLibrary)

const newBookBtn = document.querySelector("#new-book-btn")
const newBookDialog = document.querySelector('dialog')
const closeDialogBtn = document.querySelector('dialog > button')

newBookBtn.addEventListener('click', () => {
    newBookDialog.showModal()
})

closeDialogBtn.addEventListener('click', () => {
    newBookDialog.close()
})

const bookForm = document.querySelector('#book-form')

bookForm.addEventListener('submit', (event) => {
    event.preventDefault();

    addBookToLibrary(document.querySelector('#bookName').value, document.querySelector('#author').value, document.querySelector('#pages').value, document.querySelector('#read').checked);
    displayBooks();
})

table.addEventListener('click', (event) => {
    if (event.target.classList.contains('remove-button')) {
        const bookToRemoveID = event.target.parentNode.parentNode.dataset.id
        removeBook(bookToRemoveID)
        displayBooks()
    }

    if (event.target.classList.contains('bookRead')) {
        const bookToToggleRead = event.target.parentNode.dataset.id
        console.log(bookToToggleRead)
        toggleRead(bookToToggleRead)
        displayBooks()
    }
})