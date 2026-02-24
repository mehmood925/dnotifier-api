import express from "express"
import Channel from "../../service/channels.js";
import validationMiddleware from "../../middleWare/validation.js";
import channelValidation from "../../validations/channels.js"
let router = express.Router();

router.post("/discord", validationMiddleware(channelValidation.discord), async (req: any, res: any, next: any) => {
    try {
        let _channel = new Channel()
        let _response = await _channel.postDiscord(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.post("/twitter", validationMiddleware(channelValidation.twitter), async (req: any, res: any, next: any) => {
    try {
        let _channel = new Channel()
        let _response = await _channel.postDiscord(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.post("/telegram", validationMiddleware(channelValidation.telegram), async (req: any, res: any, next: any) => {
    try {
        let _channel = new Channel()
        let _response = await _channel.postTelegram(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.post("/whatsapp", validationMiddleware(channelValidation.whatsapp), async (req: any, res: any, next: any) => {
    try {
        let _channel = new Channel()
        let _response = await _channel.postWhatsapp(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

export default router;