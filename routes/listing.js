const express = require('express');
const router = express.Router();
exports.router = router;


const { isLoggedIn, validateListing, isAuthor } = require('../middleware.js');


const User = require('../models/user.js');

const listingController = require('../controllers/listing.js');

router.get('/', listingController.index);

//show Route
router.get('/read/:id', listingController.showListing);

//new get
router.get('/post', isLoggedIn, listingController.renderNewform);



//new post
router.post('/post', validateListing, isLoggedIn, listingController.createNewListing);


//edit

router.route("/edit/:id")
    .get(isLoggedIn, isAuthor, listingController.editListing)
    .patch(isLoggedIn, isAuthor, listingController.updateListing)


router.delete('/delete/:id', isLoggedIn, isAuthor, listingController.destroyListing);


module.exports = router;