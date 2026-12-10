const express = require('express');
const app = express();
 
const bookRoute = express.Router();
let Book = require('../model/Book');
 
// Get all Books
bookRoute.route('/').get((req, res) => {
    Book.find().then((response) => {
      res.status(200).json(response);
    })
    .catch((error) => {
      console.error(`Could not get books: ${error}`);
  })
})

// Delete a book
bookRoute.route('/delete-book/:id').delete((req, res) => {
 console.log(`Preparing to delete: ${req.params.id}`);
 Book.findByIdAndDelete(req.params.id).then(() => {
 console.log('Book deleted successfully.');
 res.status(200);
 })
 .catch((error) => {
 console.error(`Could not delete book: ${error}`);
 })
})
module.exports = bookRoute;
module.exports = bookRoute;
})
// Add a book
bookRoute.route('/add-book').post((req, res) => {
Book.create(req.body).then(() => {
console.log('Book added successfully.');
res.status(200);
})
.catch((error) => {
console.error(`Could not save book: ${error}`);
})
})
module.exports = bookRoute;
bookRoute.route('/update-book/:id').put((req, res, next) => {
  Book.findByIdAndUpdate(
    req.params.id,
    {
      $set: req.body
    },
    (error, data) => {
      if (error) {
        return next(error);
      } else {
        res.json(data);
      }
    }
  );
});

bookRoute.route('/read-book/:id').get((req, res) => {
  Book.findById(req.params.id, (error, data) => {
    if (error) {
      return next(error);
    } else {
      res.json(data);
    }
  });
});