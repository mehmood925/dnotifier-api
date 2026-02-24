import Joi from "joi";

export default {
    discord: Joi.object({
        id: Joi.string().required(),
        username: Joi.string().required(),
        text: Joi.string().required(),
    }),
    telegram: Joi.object({
        botToken: Joi.string().required(),
        chatId: Joi.string().required(),
        text: Joi.string().max(4096).required(),
    }),
    whatsapp: Joi.object({
        number: Joi.string().required(),
        text: Joi.string().max(4096).required(),
    }),
    twitter: Joi.object({
        consumerKey: Joi.string().required(),
        consumerSecret: Joi.string().required(),
        accessToken: Joi.string().required(),
        accessTokenSecret: Joi.string().required(),
        text: Joi.string().required(),
    }),

    channelCredentials: Joi.object({
        channelName: Joi.string().min(1).max(50),
        webhookURL: Joi.string().min(1).max(500),
        username: Joi.string().min(1).max(500),
        botToken: Joi.string().min(1).max(500),
        chatId: Joi.string().min(1).max(500),
        consumerKey: Joi.string().min(1).max(500),
        consumerSecret: Joi.string().min(1).max(500),
        accessToken: Joi.string().min(1).max(500),
        accessTokenSecret: Joi.string().min(1).max(500),
    }),
    
}
