import express from "express"
import emailService from "../../service/email.js";
import emailValidation from "../../validations/email.js"
import validationMiddleware from "../../middleWare/validation.js";

let router = express.Router();

router.post("/send-invoice", validationMiddleware(emailValidation.invoice), async (req: any, res: any, next: any) => {

    try {
        let _email = new emailService();
        let _response = await _email.sendInvoice(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }

});

router.post("/send-random-email", validationMiddleware(emailValidation.randomEMail), async (req: any, res: any, next: any) => {

    try {
        let _email = new emailService();
        let _response = await _email.sendRandomEmail(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }

});

export default router;