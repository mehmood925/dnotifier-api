import Joi from "joi";

export default {
    signup: Joi.object({
        email: Joi.string().min(3).max(50).trim().regex(new RegExp(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/)).required(),
        password: Joi.string().max(50).required(),
        displayname: Joi.string().min(3).max(50).trim().required(),
        username: Joi.string().min(3).max(50).trim().required(),
    }),
    signin: Joi.object({
        email: Joi.string().min(3).max(50).trim().regex(new RegExp(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/)).required(),
        password: Joi.string().max(50).required(),
    }),
    updatePassword: Joi.object({
        password: Joi.string().max(50).required(),
        newPassword: Joi.string().max(50).required(),
        confirmPassword: Joi.string().max(50).required(),
    }),
    forgetPassword: Joi.object({
        email: Joi.string().min(3).max(50).trim().regex(new RegExp(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/)).required(),
    }),
    resetPassword: Joi.object({
        password: Joi.string().max(50).required(),
        confirmPassword: Joi.string().max(50).required(),
    }),
    sendFeedback: Joi.object({
        text: Joi.string().min(10).max(1000).required(),
    }),
    updateMembership: Joi.object({
        planID: Joi.number().min(1).max(3).required(),
    }),


}
