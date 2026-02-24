import express from "express"
import inAppNotificationService from "../../service/inAppNotificationService.js";
import auth from '../../middleWare/auth.js'

let router = express.Router();

router.post("/send-inapp-message", async (req: any, res: any, next: any) => {

    try {
        let _inAppNotification = new inAppNotificationService();
        let _response = await _inAppNotification.sendInAppNotification(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }

});

router.patch("/update-inapp-message-status", auth, async (req: any, res: any, next: any) => {

    try {
        let _inAppNotification = new inAppNotificationService();
        let _response = await _inAppNotification.updateInAppNotifications(req.query.messageID);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }

});

router.get("/view-inapp-messages", auth, async (req: any, res: any, next: any) => {

    try {
        let _inAppNotification = new inAppNotificationService();
        let _response = await _inAppNotification.viewInAppNotifications({ userID: req.body.user.userID, page: req.query.page, limit: req.query.limit });
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }

});

export default router;