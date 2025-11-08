const { Listing } = require('../models/listing.js');
const wrapAsync = require("../utils/wrapAsync");

//index
module.exports.index = wrapAsync(async (req, res) => {
    const allRecords = await Listing.find({});
    res.render("index.ejs", { allRecords });
})

//show 
module.exports.showListing = wrapAsync(async (req, res) => {
    let { id } = req.params;
    let record = await Listing.findById(id).populate("reviews").populate("owner");
    let allReviews = record.reviews;
    let userId = record.owner._id;
    res.render('show.ejs', { record, allReviews, userId });
})

//new Listing
module.exports.renderNewform = (req, res) => {
    res.render('new.ejs');
}

//post Listing
module.exports.createNewListing = wrapAsync(async (req, res) => {
    let { id } = req.params;
    let { title, description, url, price, location, country } = req.body;
    await Listing.create({ title, description, image: { filename: "", url: url }, price, location, country, owner: req.user._id });
    req.flash('success', 'New listing Added');
    res.redirect('/listings');
})

//edit 
module.exports.editListing = wrapAsync(async (req, res) => {
    let { id } = req.params;
    let record = await Listing.findById(id);
    res.render('edit.ejs', { record });
})

//Update
module.exports.updateListing = wrapAsync(async (req, res) => {
    console.log("patch req received");
    let { id } = req.params;
    let record = await Listing.findById(id);
    let updates = {};

    for (let key in req.body) {
        if (req.body[key] !== undefined && req.body[key] !== record[key]) {
            updates[key] = req.body[key];
        }
    }

    if (Object.keys(updates).length === 0) {
        console.log("No changes made");
        return res.redirect('/listings');
    }

    let updatedRecord = await Listing.findByIdAndUpdate(id, updates, { new: true });
    req.flash('success', 'listing updated');
    res.redirect('/listings');
})

module.exports.destroyListing = wrapAsync(async (req, res) => {
    let { id } = req.params;
    let deletedRecord = await Listing.findByIdAndDelete(id);
    console.log("Deleted one Document");
    req.flash('success', 'listing deleted');
    res.redirect('/listings');
})