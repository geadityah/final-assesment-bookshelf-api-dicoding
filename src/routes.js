const express = require('express');
const router = express.Router();
const handler = require('./handler.js');

router.post('/', handler.addBooksContoller);
router.get('/', handler.getAllBooksController);
router.get('/:bookId', handler.getDetailBooksByIdController);
router.put('/:bookId', handler.updateBooksByIdController);
router.delete('/:bookId', handler.deleteBooksByIdController);

module.exports = router;