import Joi from "joi";

export default {
    initialize: Joi.object({
        name: Joi.string().min(3).max(100).required(),
        version: Joi.string().min(3).max(50).required(),
        type: Joi.string().valid('blockchain', 'mobile', 'standard_app', 'node').required(),
    }),
    deleteApp: Joi.object({
        state: Joi.number().valid(5).required(),
    }),
    searchContract: Joi.object({
        chain: Joi.string().min(3).max(100).required(),
        address: Joi.string().min(3).max(500).required(),
        //appID: Joi.string().min(3).max(500),
    }),
    initializeAppContract: Joi.object({
        name: Joi.string().min(3).max(50),
        appID: Joi.string().min(3).max(500).required(),
        contractID: Joi.string().min(3).max(500).required(),
        contractAddress: Joi.string().min(3).max(500),
        chain: Joi.string().min(3).max(100),
    }),
    editAppContract: Joi.object({
        contractEvents: Joi.array().items(Joi.object({
            name: Joi.string().min(3).max(100).required(),
            notificationTypes: Joi.array().items(Joi.object({
                type: Joi.string().min(1).max(200).required(),
                text: Joi.string().min(1).max(1000),
                convertedText: Joi.string().min(1).max(1000),
                endpoint: Joi.string().min(1).max(1000),
            })).required(),
            isConfigured: Joi.boolean(),
        })),
    }),
    listAppContracts: Joi.object({
        appID: Joi.string().min(3).max(300).required(),
    }),
    listAppCredentials: Joi.object({
        password: Joi.string().max(50).required(),
    }),
    validateApp: Joi.object({
        secretKey: Joi.string().max(300).required(),
        appId: Joi.string().max(300).required(),
        appToken: Joi.string().max(300).required(),
    }),
}
