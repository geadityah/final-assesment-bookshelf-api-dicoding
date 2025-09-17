const express = require('express');
const router = require('./routes.js');
const app = express();
const port = 9000;



app.use(express.json());

app.use('/books', router);



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});