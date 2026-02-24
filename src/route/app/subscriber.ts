import express from "express"
import Web3 from "web3";
import * as fs from 'fs';
import subscribeService from "../../service/subscribeService.js";
import profileService from "../../service/profileService.js";
import auth from '../../middleWare/auth.js'

let router = express.Router();

router.route("/subscribe").post(auth, async (req: any, res: any, next: any) => {

    let _service = new subscribeService();
    let _response = await _service.subscribe(req.body);

    return res.send(_response);
  
});

router.post("/un-subscribe", async (req: any, res: any, next: any) => {

    let _service = new subscribeService();
    let _response = await _service.unSubscribe(req.body);

    return res.send(_response);
  
});

router.get("/list-notification", auth ,async (req: any, res: any, next: any) => {
    
    let _service = new profileService();
    let _response = await _service.listNotifications(req.body);

    return res.send(_response);
  
});

router.get("/list-subscription", auth ,async (req: any, res: any, next: any) => {
    
    let _service = new subscribeService();
    let _response = await _service.listSubscriptions(req.body);

    return res.send(_response);
  
});

// Subscribe a contract event in database
async function subscribeEvent(params:any) {
    // params[0] = contract address
    // params[1] = array of events
    // params[2] = username

    // Check how many events/notifications user has subscribed so far.
    // Create a subscription list in redis/database/inmemory

}

// Subscribe a contract event in database
async function listSubscribers(params:any) {
    // params[0] = contract address
    // params[1] = array of events

    // Get Users list, who has subscribed for particular contract address and events

}







export default router;
