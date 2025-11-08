const Joi=require('joi');

const listingSchema=Joi.object({
        title:Joi.string().required(),
        description:Joi.string().required(),
        price:Joi.number().required(),
        url:Joi.string().allow("",null),
        country:Joi.string().required(),    
        location:Joi.string().required(),
})


const reviewSchema=Joi.object({
        username:Joi.string().allow("",null),
        rating:Joi.number().required(),
        comment:Joi.string().required()
})



module.exports={listingSchema,reviewSchema};