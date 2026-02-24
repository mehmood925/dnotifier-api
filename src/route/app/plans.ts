import express from "express"
import Plans from "../../service/plans.js";

let router = express.Router();

router.get("/list-plans", async (req: any, res: any, next: any) => {

    try {
        let _plans = new Plans()
        let _response = await _plans.getPlans();
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }

});

export default router;