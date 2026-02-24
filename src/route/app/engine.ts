import express from "express"
import engineService from "../../service/engineService.js";

let router = express.Router();

router.post("/check-updates", async (req: any, res: any, next: any) => {

    var _service = new engineService();
    var _response = await _service.getPendingNotifications(req.body);

    return res.send(_response);
  
});

router.post("/process-notifications", async (req: any, res: any, next: any) => {
    try {
        var _service = new engineService();
        var _response = await _service.processNotifications(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});


export default router;