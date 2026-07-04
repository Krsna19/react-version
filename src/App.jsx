import { useEffect, useState } from "react";

const API_URL = "https://jsonplaceholder.typicode.com/todos";

function App() {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    title: "",
    author: "",
    year: "",
  });

  useEffect(() => {
    async function loadBooks() {
      setLoading(true);
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error("Failed to load books");
        }

        const data = await response.json();
        const apiBooks = data.slice(0, 5).map((todo) => ({
          id: todo.id,
          title: todo.title,
          author: `API Author ${todo.userId}`,
          year: 2024,
        }));

        setBooks(apiBooks);
      } catch (err) {
        setError("Could not load books from the API.");
      } finally {
        setLoading(false);
      }
    }

    loadBooks();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.title || !form.author || !form.year) {
      alert("Please fill all fields");
      return;
    }

    const newBook = {
      id: Date.now(),
      title: form.title,
      author: form.author,
      year: form.year,
    };

    setBooks((prev) => [newBook, ...prev]);
    setForm({ title: "", author: "", year: "" });
  }

  function deleteBook(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this book?",
    );
    if (!confirmed) return;

    setBooks((prev) => prev.filter((book) => book.id !== id));
  }

  const filteredBooks = books.filter((book) => {
    const term = searchTerm.toLowerCase();
    if (!term) return true;

    return (
      book.title.toLowerCase().includes(term) ||
      book.author.toLowerCase().includes(term)
    );
  });

  return (
    <div className="app">
      <header>
        <h1>📚 My Library</h1>
        <p>Manage your book collection</p>
      </header>

      <main>
        <section className="form-section">
          <h2>Add a New Book</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="title"
              placeholder="Enter book title"
              value={form.title}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="author"
              placeholder="Enter author name"
              value={form.author}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="year"
              placeholder="Enter publication year"
              value={form.year}
              onChange={handleChange}
              required
            />

            <button type="submit">Add Book</button>
          </form>
        </section>

        <section className="search-section">
          <h2>Search Books</h2>
          <input
            type="text"
            placeholder="Search by title or author"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </section>

        <section className="books-section">
          <h2>My Books</h2>

          {loading ? (
            <p className="empty-message">Loading books...</p>
          ) : error ? (
            <p className="empty-message">{error}</p>
          ) : filteredBooks.length === 0 ? (
            <p className="empty-message">No books found.</p>
          ) : (
            <div className="books-container">
              {filteredBooks.map((book) => (
                <div key={book.id} className="book-card">
                  <h3>{book.title}</h3>
                  <p>
                    <strong>Author:</strong> {book.author}
                  </p>
                  <p>
                    <strong>Year:</strong> {book.year}
                  </p>
                  <div className="book-meta">
                    <button
                      className="delete-btn"
                      onClick={() => deleteBook(book.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer>
        <p>&copy; 2026 My Library. Built with ❤️ by Krishna.</p>
      </footer>
    </div>
  );
}

export default App;
