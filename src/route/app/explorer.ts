import express from "express"
import contractService from '../../service/contractService.js'
import auth from '../../middleWare/auth.js'
let router = express.Router();

router.post("/init-contract", auth, async (req: any, res: any, next: any) => {

    const _service = new contractService();
    const _response = await _service.initializeContract(req.body);

    return res.send(_response);
  
});

router.get("/list-contract", async (req: any, res: any, next: any) => {

    const _service = new contractService();
    const _response = await _service.viewContracts(req.body);

    return res.send(_response);
  
});

export default router;
