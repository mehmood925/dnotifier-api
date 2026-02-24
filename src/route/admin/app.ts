import express from "express"
import appService from "../../service/appService.js";
import auth from '../../middleWare/auth.js'
import pagination from '../../middleWare/pagination.js'
import contractService from "../../service/contractService.js";
import validationMiddleware from "../../middleWare/validation.js";
import appValidation from "../../validations/app.js"
import paymentValidation from "../../validations/paymentDetails.js"
import paymentService from "../../service/paymentDetails.js";
import contractTransactionDetailsService from "../../service/contractTransactionDetailsService.js";

const router = express.Router();

router.post("/initialize-app", validationMiddleware(appValidation.initialize), auth, async (req: any, res: any, next: any) => {
    try {

        const _service = new appService();
        const _response = await _service.initializeApp(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.get("/list-apps", auth, pagination, async (req: any, res: any, next: any) => {
    try {
        const _service = new appService();
        const _response = await _service.viewApps(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }

});

router.get("/list-terminated-apps", auth, pagination, async (req: any, res: any, next: any) => {
    try {
        const _service = new appService();
        const _response = await _service.viewTerminatedApps(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }

});

router.get("/list-single-app", auth, async (req: any, res: any, next: any) => {
    try {
        req.body.appID = req.query.appID ? req.query.appID : ''
        const _service = new appService();
        const _response = await _service.viewSingleApp(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }

});

router.get("/apps-summary", auth, async (req: any, res: any, next: any) => {
    try {
        const _service = new appService();
        const _response = await _service.viewAppsSummary(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }

});

router.post("/list-app-credentials", validationMiddleware(appValidation.listAppCredentials), auth, async (req: any, res: any, next: any) => {
    try {
        req.body.appID = req.query.appID ? req.query.appID : ''
        const _service = new appService();
        const _response = await _service.viewAppCredentials(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }

});

router.delete("/delete-app", validationMiddleware(appValidation.listAppCredentials), auth, async (req: any, res: any, next: any) => {
    try {

        req.body.appID = req.query.appID ? req.query.appID : ''
        const _service = new appService();
        const _response = await _service.deleteApp(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});



router.post("/initialize-app-contract", validationMiddleware(appValidation.initializeAppContract), auth, async (req: any, res: any, next: any) => {
    try {

        const _service = new appService();
        const _response = await _service.initializeAppContracts(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.post("/list-app-contracts", validationMiddleware(appValidation.listAppContracts), auth, pagination, async (req: any, res: any, next: any) => {
    try {
        const _service = new appService();
        const _response = await _service.viewAppContracts(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.post("/list-terminated-app-contracts", validationMiddleware(appValidation.listAppContracts), auth, pagination, async (req: any, res: any, next: any) => {
    try {
        const _service = new appService();
        const _response = await _service.viewTerminatedAppContracts(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.post("/list-single-app-contract", auth, async (req: any, res: any, next: any) => {
    try {
        req.body.contractID = req.query.contractID ? req.query.contractID : ''
        const _service = new appService();
        const _response = await _service.viewSingleAppContract(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});


router.post("/view-contract-event-variables", auth, async (req: any, res: any, next: any) => {
    try {
        req.body.contractID = req.query.contractID ? req.query.contractID : ''
        const _service = new appService();
        const _response = await _service.viewContractVariables(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.patch("/edit-app-contract", validationMiddleware(appValidation.editAppContract), auth, async (req: any, res: any, next: any) => {
    try {
        req.body.contractID = req.query.contractID ? req.query.contractID : '';
        req.body.target = req.query.state % 1 == 0 ? req.query.state * 1 : 1;
        const _service = new appService();
        const _response = await _service.editAppContracts(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.delete("/delete-app-contract", validationMiddleware(appValidation.listAppCredentials), auth, async (req: any, res: any, next: any) => {
    try {
        req.body.contractID = req.query.contractID ? req.query.contractID : ''
        const _service = new appService();
        const _response = await _service.deleteAppContract(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.post("/search-smart-contract", validationMiddleware(appValidation.searchContract), auth, async (req: any, res: any, next: any) => {
    try {
        const _service = new contractService();
        const _response = await _service.initializeContract(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});


router.get("/get-payment-details", auth, async (req: any, res: any, next: any) => {
    try {
        const _payment = new paymentService();
        const _response = await _payment.getPaymentDetails(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

//router.post("/add-payment-details", validationMiddleware(paymentValidation.addPaymentDetails), auth, async (req: any, res: any, next: any) => {
router.post("/add-payment-details", auth, async (req: any, res: any, next: any) => {
    try {
        const _payment = new paymentService();
        console.log({reqbody: req.body})
        const _response = await _payment.addPaymentDetails(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.delete("/delete-payment-details", auth, async (req: any, res: any, next: any) => {
    try {
        const _payment = new paymentService();
        const _response = await _payment.deletePaymentDetails(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.post("/add-billing-data", auth, async (req: any, res: any, next: any) => {
    try {
        const _payment = new contractTransactionDetailsService();
        const _response = await _payment.addData(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.get("/get-billing-data", auth, async (req: any, res: any, next: any) => {
    try {
        const _payment = new contractTransactionDetailsService();
        const _response = await _payment.getData(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

export default router;