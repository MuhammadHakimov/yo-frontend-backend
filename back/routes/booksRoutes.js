
import express from "express";
import { books } from "../data/books.js";

const router = express.Router();

router.get("/", (req, res) => {
  try {
    const { technology, search } = req.query;

    let result = [...books];

    if (technology && technology !== "all") {
      result = result.filter(
        book => book.technology === technology
      );
    }

    if (search) {
      const query = search.toLowerCase();

      result = result.filter(book =>
        Object.values(book.title).some(title =>
          title.toLowerCase().includes(query)
        )
      );
    }

    res.json({
      success: true,
      total: result.length,
      books: result
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Хатогӣ ҳангоми гирифтани китобҳо"
    });
  }
});

router.get("/:id", (req, res) => {
  const book = books.find(
    item => item.id === Number(req.params.id)
  );

  if (!book) {
    return res.status(404).json({
      success: false,
      message: "Китоб ёфт нашуд"
    });
  }

  res.json({
    success: true,
    book
  });
});

export default router;
