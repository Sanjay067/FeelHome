const wrapAsync = require('../utils/wrapAsync.js');

const Review = require('../models/reviews.js');


const { Listing } = require('../models/listing.js');



module.exports.addReview = wrapAsync(async (req, res) => {

    let { id } = req.params;
    let { rating, comment } = req.body;
    let listing = await Listing.findById(id);
    let username = req.user.username;
    let review = await Review.create({ username, rating, comment });
    listing.reviews.push(review._id);
    await listing.save();

    res.redirect(`/listings/read/${id}`);
})

module.exports.destroyReview = wrapAsync(async (req, res) => {
    let { id, reviewId } = req.params;
    await Review.findByIdAndDelete(reviewId);
    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    res.redirect(`/listings/read/${id}`);
})