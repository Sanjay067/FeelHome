const { listingSchema, reviewSchema } = require('./validateSchema.js');
const ExpressError = require('./utils/ExpressError.js');
const { Listing } = require('./models/listing.js');
const Review = require('./models/reviews.js');


module.exports.isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.flash("error", "You must be Logged in");
        return res.redirect('/login');
    }
    next();
}

module.exports.saveRedirectUrl = (req, res, next) => {
    res.locals.redirectUrl = req.session.reqPath || null;
    if (res.locals.redirectUrl) {
        console.log('Redirecting to:', res.locals.redirectUrl);
        delete req.session.reqPath; // Clear after saving
    }
    next();
}

module.exports.validateListing = (req, res, next) => {
    const { error } = listingSchema.validate(req.body);
    if (error) {
        // Collect all error messages into one string, joined by a period
        const errMsg = error.details.map(el => el.message).join(". ");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
}


module.exports.validateReviews = (req, res, next) => {
    const { error } = reviewSchema.validate(req.body);
    if (error) {
        // Collect all error messages into one string, joined by a period
        const errMsg = error.details.map(el => el.message).join(". ");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }

}

module.exports.isAuthor = async (req, res, next) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Listing not found");
        return res.redirect('/listings');
    }
    let user_id = listing.owner;
    if (res.locals.currUser && res.locals.currUser._id.toString() === user_id.toString()) {
        // User is the owner – allow request to proceed
        return next();
    }
    req.flash("error", "Access denied");
    return res.redirect(`/listings/read/${id}`);
};


module.exports.isWriter = async (req, res, next) => {
    let { id } = req.params;
    let { reviewId } = req.params;
    let review = await Review.findById(reviewId);
    if (req.user.username != review.username) {
        req.flash('error', 'You cant delete others reviews');
        return res.redirect(`/listings/read/${id}`);
    }
    next();

}

