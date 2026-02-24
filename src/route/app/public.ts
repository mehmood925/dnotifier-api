import express from "express"
import Channel from "../../service/channels.js";
import validationMiddleware from "../../middleWare/validation.js";
import AppValidation from "../../validations/app.js"
import Faq from "../../service/faq.js";
import _AppValidation from "../../service/appValidation.js";
let router = express.Router();

router.get("/frequently-asked-questions", async (req: any, res: any, next: any) => {
    try {
        const _faqs = new Faq();
        const _response = await _faqs.getFaq();
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.post("/validate-app-credentials", validationMiddleware(AppValidation.validateApp), async (req: any, res: any, next: any) => {
    try {
        const _appValidation = new _AppValidation();
        const _response = await _appValidation.validateApp(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

export default router;