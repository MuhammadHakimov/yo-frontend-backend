
import books from "../data/books.js";

export const getBooks = (req, res) => {
  try {
    const { technology, search } = req.query;

    let filteredBooks = [...books];

    if (technology) {
      filteredBooks = filteredBooks.filter(
        (book) =>
          book.technology.toLowerCase() === technology.toLowerCase()
      );
    }

    if (search) {
      const searchText = search.toLowerCase();

      filteredBooks = filteredBooks.filter((book) => {
        const title =
          typeof book.title === "string"
            ? book.title
            : Object.values(book.title || {}).join(" ");

        const description =
          typeof book.description === "string"
            ? book.description
            : Object.values(book.description || {}).join(" ");

        return (
          title.toLowerCase().includes(searchText) ||
          description.toLowerCase().includes(searchText) ||
          (book.author || "").toLowerCase().includes(searchText)
        );
      });
    }

    res.status(200).json({
      success: true,
      count: filteredBooks.length,
      books: filteredBooks
    });
  } catch (error) {
    console.error("Get books error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to load books"
    });
  }
};

export const getBookById = (req, res) => {
  try {
    const book = books.find(
      (item) => String(item.id) === req.params.id
    );

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found"
      });
    }

    res.status(200).json({
      success: true,
      book
    });
  } catch (error) {
    console.error("Get book error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to load book"
    });
  }
};
