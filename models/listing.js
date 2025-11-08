const mongoose=require('mongoose');

let defaultURL="https://images.unsplash.com/photo-1563898232559-bffdd9c5c47d?q=80&w=415&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"


const Review=require('./reviews');



let listingScheme=mongoose.Schema(
    {
        title:{
            type :String,
            required:true
        },
        description:{
            type :String
        },
        image: {
            filename: String,
            url: {
                type: String,
                default:defaultURL,
                set: v => (typeof v === 'string' && v.trim() === '' ? defaultURL : v)
                
            }
        },
        price:{
            type :Number,
            required:true
        },
        location:{
            type :String,
            required:true
        },
        country:{
            type :String,
            required:true
        },
        reviews:[{
            type:mongoose.Schema.ObjectId,
            ref:'Review'
        }],
        owner:{
            type:mongoose.Schema.ObjectId,
            ref:'User'
        },
    }
)

listingScheme.post("findOneAndDelete",async(listing)=>{
    if(listing){
        await Review.deleteMany({_id:{$in:listing.reviews}});
    }
}) 

const Listing=mongoose.model('Listing',listingScheme);

module.exports={Listing,listingScheme};
