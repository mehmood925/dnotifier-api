import Joi from "joi";

export default {
    addPaymentDetails: Joi.object({
        token: Joi.string().max(300).trim().required(),
    }),
    
    
}
