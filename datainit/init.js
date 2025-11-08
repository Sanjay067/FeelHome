const mongoose = require('mongoose');

const { Listing } = require('../models/listing.js');

let listings = require('./data.js');
// console.log(listings.data);

async function main() {
    await mongoose.connect("mongodb://localhost:27017/Airbnb");
}

main()
    .then(() => {
        console.log("Connected to Db ");
    })
    .catch((err) => {
        console.log("Error :", err);
    })


Listing.UpdateMany({}, { $set: { owner: ObjectId('687e3a8de40b72cfdb45b4a1') } });

// Listing.insertMany(listings)
// .then(()=>{
//     console.log("Inserted");
// })
// .catch((err)=>{
//     console.log("Error :",err);
// })

// ({},{$set:
//     {image:{
//         filename:listings.filename,
//         url:listings.url
//     }}})

// let newListing=new Listing(
//       {
//     title: "Cozy Beachfront Cottage",
//     description:
//       "Escape to this charming beachfront cottage for a relaxing getaway. Enjoy stunning ocean views and easy access to the beach.",
//     image: {
//       filename: "listingimage",
//       url: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
//     },
//     price: 1500,
//     location: "Malibu",
//     country: "United States",
//   }
// )

// newListing.save()
// .then(()=>{
//     console.log("Data Saved");
// })
// .catch((err)=>{
//     console.log("Error :",err);
// })


// db.listings.updateMany({},{$set:{owner:ObjectId('687e3a8de40b72cfdb45b4a1')}})