import express from "express";

const app = express();
const PORT = 4000;

app.use(express.json());

let books = [
  { id: 1, title: "The Alchemist", author: "Paulo Coelho", price: 350, category: "Fiction" },
  { id: 2, title: "Wings of Fire", author: "A. P. J. Abdul Kalam", price: 250, category: "Biography" },
  { id: 3, title: "Clean Code", author: "Robert C. Martin", price: 550, category: "Programming" }
];

// GET /books - get all books
app.get("/books", (req, res) => {
  res.status(200).json(books);
});

// GET /books/:id - get one book by ID
app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find(item => item.id === id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
  res.status(200).json(book);
});

// POST /books - add a book
app.post("/books", (req, res) => {
  const { id, title, author, price, category } = req.body;

  if (id === undefined || !title || !author || price === undefined || price === null) {
    return res.status(400).json({
      message: "Required fields: id, title, author and price"
    });
  }

  if (books.some(item => item.id === Number(id))) {
    return res.status(409).json({ message: "Book ID already exists" });
  }

  const newBook = {
    id: Number(id),
    title,
    author,
    price: Number(price),
    category: category || "General"
  };

  books.push(newBook);
  res.status(201).json({
    message: "Book added successfully",
    book: newBook
  });
});

// PUT /books/:id - update a book
app.put("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex(item => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Book not found" });
  }

  const { title, author, price, category } = req.body;
  if (title !== undefined) books[index].title = title;
  if (author !== undefined) books[index].author = author;
  if (price !== undefined) books[index].price = Number(price);
  if (category !== undefined) books[index].category = category;

  res.status(200).json({
    message: "Book updated successfully",
    book: books[index]
  });
});

// DELETE /books/:id - delete a book
app.delete("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex(item => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Book not found" });
  }

  const deletedBook = books.splice(index, 1)[0];
  res.status(200).json({
    message: "Book deleted successfully",
    book: deletedBook
  });
});

// Invalid route
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Invalid JSON handler
app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({ message: "Invalid JSON request body" });
  }
  next(error);
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
