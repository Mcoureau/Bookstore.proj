const API_URL = 'https://bookstore-api-six.vercel.app/api/books';

const bookForm = document.getElementById('book-form');
const bookList = document.getElementById('book-list');
const modeToggle = document.getElementById('mode-toggle');
const body = document.body;

// Load books on page load
document.addEventListener('DOMContentLoaded', () => {
  fetchBooks();
});

// Fetch and display books from API
function fetchBooks() {
  fetch(API_URL)
    .then((res) => res.json())
    .then((books) => {
      bookList.innerHTML = ''; // Clear previous content
      books.forEach(book => renderBook(book));
    })
    .catch((error) => console.error('Error fetching books:', error));
}

// Render book row
function renderBook(book) {
  const row = document.createElement('tr');

  row.innerHTML = `
    <td>${book.title}</td>
    <td>${book.author}</td>
    <td>${book.publisher}</td>
    <td><button data-id="${book._id}" class="delete-btn">Delete</button></td>
  `;

  // Attach delete event
  row.querySelector('.delete-btn').addEventListener('click', (e) => {
    const id = e.target.getAttribute('data-id');
    deleteBook(id, row);
  });

  bookList.appendChild(row);
}

// Handle form submission to add book
bookForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const formData = new FormData(bookForm);
  const newBook = {
    title: formData.get('title'),
    author: formData.get('author'),
    publisher: formData.get('PUBLISHER'),
  };

  fetch(API_URL, {
    method: 'POST',
    body: JSON.stringify(newBook),
    headers: {
      'Content-Type': 'application/json',
    },
  })
    .then((res) => res.json())
    .then((book) => {
      renderBook(book);
      bookForm.reset();
    })
    .catch((error) => console.error('Error adding book:', error));
});

// Delete book
function deleteBook(id, row) {
  fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  })
    .then((res) => res.json())
    .then(() => {
      row.remove();
    })
    .catch((error) => console.error('Error deleting book:', error));
}

// Dark mode toggle
modeToggle.addEventListener('click', () => {
  body.classList.toggle('dark-mode');
});
