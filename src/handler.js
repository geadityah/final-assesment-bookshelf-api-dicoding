const { nanoid } = require("nanoid");
const books = require("./books.js");

const addBooksContoller = (req, res) => {
    const {
        name,
        year,
        author,
        summary,
        publisher,
        pageCount,
        readPage,
        reading,
    } = req.body;

    if (!name) {
        return res.status(400).json({
            status: "fail",
            message: "Gagal menambahkan buku. Mohon isi nama buku",
        });
    }
    if (readPage > pageCount) {
        return res.status(400).json({
            status: "fail",
            message:
                "Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount",
        });
    }

    const id = nanoid(16);
    const insertedAt = new Date().toISOString();
    const updatedAt = insertedAt;
    const finished = pageCount === readPage;

    const newBook = {
        id,
        name,
        year,
        author,
        summary,
        publisher,
        pageCount,
        readPage,
        reading,
        finished,
        insertedAt,
        updatedAt,
    };

    books.push(newBook);

    return res.status(201).json({
        status: "success",
        message: "Buku berhasil ditambahkan",
        data: { bookId: id },
    });
};

const getAllBooksController = (req, res) => {
    const { name, reading, finished } = req.query;
    let filteredBooks = books;
    if (name) {
        filteredBooks = filteredBooks.filter((book) =>
            book.name.toLowerCase().includes(name.toLowerCase())
        );
    }
    if (reading) {
        filteredBooks = filteredBooks.filter(
            (book) => Number(book.reading) === Number(reading)
        );
    }
    if (finished) {
        filteredBooks = filteredBooks.filter(
            (book) => Number(book.finished) === Number(finished)
        );
    }
    res.status(200).json({
        status: "success",
        data: {
            books: books.map((book) => ({
                id: book.id,
                name: book.name,
                publisher: book.publisher,
            })),
        },
    });
};

const getDetailBooksByIdController = (req, res) => {
    const { bookId } = req.params;
    const book = books.find((b) => b.id === bookId);
    if (book !== undefined) {
        return res.status(200).json({
            status: "success",
            data: {
                book,
            },
        });
    } else {
        return res.status(404).json({
            status: "fail",
            message: "Buku tidak ditemukan",
        });
    }
};

const updateBooksByIdController = (req, res) => {
    const { bookId } = req.params;
    const {
        name,
        year,
        author,
        summary,
        publisher,
        pageCount,
        readPage,
        reading,
    } = req.body;
    const bookIndex = books.findIndex((b) => b.id === bookId);
    if (bookIndex === -1) {
        return res.status(404).json({
            status: "fail",
            message: "Gagal memperbarui buku. Id tidak ditemukan",
        });
    }
    if (!name) {
        return res.status(400).json({
            status: "fail",
            message: "Gagal memperbarui buku. Mohon isi nama buku",
        });
    }
    if (readPage > pageCount) {
        return res.status(400).json({
            status: "fail",
            message:
                "Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount",
        });
    }
    const updatedAt = new Date().toISOString();
    const finished = pageCount === readPage;

    books[bookIndex] = {
        ...books[bookIndex],
        name,
        year,
        author,
        summary,
        publisher,
        pageCount,
        readPage,
        reading,
        finished,
        updatedAt,
    };
    return res.status(200).json({
        status: "success",
        message: "Buku berhasil diperbarui",
    });
};

const deleteBooksByIdController = (req, res) => {
    const { bookId } = req.params;
    const bookIndex = books.findIndex((b) => b.id === bookId);
    if (bookIndex === -1) {
        return res.status(404).json({
            status: "fail",
            message: "Buku gagal dihapus. Id tidak ditemukan",
        });
    }
    books.splice(bookIndex, 1);
    return res.status(200).json({
        status: "success",
        message: "Buku berhasil dihapus",
    });
};

module.exports = {
    addBooksContoller,
    getAllBooksController,
    getDetailBooksByIdController,
    updateBooksByIdController,
    deleteBooksByIdController,
};
