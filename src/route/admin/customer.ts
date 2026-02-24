import express from "express"
import auth, { validateToken } from "../../middleWare/auth.js";
import validationMiddleware from "../../middleWare/validation.js";
import loginMiddleware from "../../middleWare/loginAttempts.js";
import customerValidation from "../../validations/customer.js"
import channelCredentialsValidation from "../../validations/channels.js"
import profileService from "../../service/profileService.js";
import response from "../../utility/response.js";
import customerModel from "../../model/customerModel.js";

const router = express.Router();

router.post("/signup", validationMiddleware(customerValidation.signup), async (req: any, res: any, next: any) => {
    try {
        const _service = new profileService();
        req.body.type = "customer";
        const _response = await _service.signUp(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.post("/signin", validationMiddleware(customerValidation.signin), async (req: any, res: any, next: any) => {
    try {
        let _responseLoginAttempts: any = await loginMiddleware(req.body);
        if (_responseLoginAttempts.responseCode !== 200) {
            return res.send(_responseLoginAttempts)
        }
        const _service = new profileService();
        _responseLoginAttempts.responseData.type = "customer";
        const _response = await _service.signIn(_responseLoginAttempts.responseData);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.post("/validate", async (req: any, res: any, next: any) => {
    try {
        const _res = await validateToken(req);
        if (_res == 404) {
            return res.send(new response(404, ''));
        }
        return res.send(new response(200, _res));
    }
    catch (err) {
        return res.send(err);
    }
});

router.post("/validate-forgetpassword-otp", async (req: any, res: any, next: any) => {
    try {
        const _service = new profileService();
        req.body.type = "customer";
        req.body.otp = req.query.otp ? req.query.otp : ''
        const _response = await _service.validateResetPasswordOtp(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.post("/update-password", validationMiddleware(customerValidation.updatePassword), auth, async (req: any, res: any, next: any) => {
    try {
        const _service = new profileService();
        req.body.type = "customer";
        const _response = await _service.updatePassword(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.post("/send-feedback", validationMiddleware(customerValidation.sendFeedback), auth, async (req: any, res: any, next: any) => {
    try {
        const _service = new customerModel();
        const _response = await _service.sendFeedback(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.post("/forget-password", validationMiddleware(customerValidation.forgetPassword), async (req: any, res: any, next: any) => {
    try {
        const _service = new customerModel();
        const _response = await _service.forgetPassword(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.post("/reset-password", validationMiddleware(customerValidation.resetPassword), async (req: any, res: any, next: any) => {
    try {
        req.body.token = req.query.token ? req.query.token : ''
        const _service = new customerModel();
        const _response = await _service.resetPassword(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.get("/verify-email", async (req: any, res: any, next: any) => {
    try {
        const _service = new customerModel();
        const _response = await _service.verifyEmail(req.query);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.post("/send-email-verification-link", async (req: any, res: any, next: any) => {
    try {
        const _service = new customerModel();
        const _response = await _service.sendEmailVerificationLink(req.query);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.get("/list-plans", auth, async (req: any, res: any, next: any) => {
    try {
        const _service = new customerModel();
        const _response = await _service.listPlans(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.post("/update-membership", auth, async (req: any, res: any, next: any) => {
    try {
        const _service = new customerModel();
        const _response = await _service.updateMembership(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.post("/create-channel-credentials", validationMiddleware(channelCredentialsValidation.channelCredentials), auth, async (req: any, res: any, next: any) => {
    try {
        const _service = new customerModel();
        const _response = await _service.createChannelCredentials(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.get("/get-channel-credentials", auth, async (req: any, res: any, next: any) => {
    try {
        const _service = new customerModel();
        const _response = await _service.getChannelCredentials(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.get("/get-single-channel-credential", auth, async (req: any, res: any, next: any) => {
    try {
        req.body.id = req.query.id ? req.query.id : ''
        const _service = new customerModel();
        const _response = await _service.getChannelCredentialsById(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

router.patch("/update-channel-credentials", validationMiddleware(channelCredentialsValidation.channelCredentials), auth, async (req: any, res: any, next: any) => {
    try {
        req.body.id = req.query.id ? req.query.id : ''
        const _service = new customerModel();
        const _response = await _service.updateChannelCredentials(req.body);
        return res.send(_response);
    }
    catch (err) {
        return res.send(err);
    }
});

export default router;