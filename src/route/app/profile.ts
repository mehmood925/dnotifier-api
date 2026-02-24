import express from "express"

import * as fs from 'fs';
import profileService from "../../service/profileService.js";

let router = express.Router();



router.post("/signup", async (req: any, res: any, next: any) => {

    let _service = new profileService();
    req.body.type = "user";
    let _response = await _service.signUp(req.body);

    return res.send(_response);
  
});

router.post("/signin", async (req: any, res: any, next: any) => {

    let _service = new profileService();
    req.body.type = "user";
    let _response = await _service.signIn(req.body);

    return res.send(_response);
  
});


export default router;
