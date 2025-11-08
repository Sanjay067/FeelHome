const mongoose=require('mongoose');

const reviewSchema=mongoose.Schema({
    username:{
        type:String
    },
    rating :{
        type:Number
    },
    comment:{
        type:String,
        required:true
    },
    createdAt:{
       type:Date,
       default:Date.now
    }
});


module.exports=mongoose.model('Review',reviewSchema);