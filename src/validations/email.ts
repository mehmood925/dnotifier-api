import Joi from "joi";

export default {
    invoice: Joi.object({
        subject: Joi.string().min(3).max(100).required(),
        customerID: Joi.string().min(3).max(100).required(),
        companyName: Joi.string().min(3).max(100).required(),
        companyAddress: Joi.string().min(3).max(100).required(),
        companyContact: Joi.string().min(3).max(100).required(),
        companyEmail: Joi.string().min(3).max(100).required(),
        companyBankAccountNumer: Joi.string().min(3).max(100).required(),
        companyBankAccountTitle: Joi.string().min(3).max(100).required(),
        companyBankName: Joi.string().min(3).max(100).required(),
        invoiceAmount: Joi.number().min(1).max(100000000).required(),
        invoiceTaxPercentage: Joi.number().min(0).max(100).required(),
        invoiceAdditionalNotice: Joi.string().min(3).max(100).required(),
        numberOfDueDays: Joi.number().min(0).max(30).required(),
    }),
    randomEMail: Joi.object({
        subject: Joi.string().min(3).max(100).required(),
        email: Joi.string().min(3).max(50).trim().regex(new RegExp(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/)).required(),
        body: Joi.string().min(3).max(5000).required(),

    }),
}
