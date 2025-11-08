const express = require('express');
const router = express.Router();

const{isLoggedIn, validateReviews, isWriter}= require('../middleware.js');


const reviewController= require('../controllers/review.js');


//create review
router.post('/read/:id/reviews',validateReviews,isLoggedIn,reviewController.addReview);

//delete review 
router.delete('/read/:id/reviews/:reviewId',isLoggedIn,isWriter,reviewController.destroyReview);


module.exports = router;