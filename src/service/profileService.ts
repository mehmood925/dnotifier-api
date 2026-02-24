import { randomUUID } from 'crypto';
import user from '../entity/user.js';
import userNotifications from '../entity/userNotification.js';
import customerFactory from '../factory/customerFactory.js';
import userModel from '../model/userModel.js';
import logger from '../utility/logger.js';
import response from '../utility/response.js';


class profileService {

    async signUp(params: any) {
        try {
            let obj: any = customerFactory.getUserType(params.type);
            return obj.signup(params);
        } catch (error) {
            return new response(500, JSON.stringify(error));
        }

    }

    async signIn(params: any) {
        try {
            let obj: any = customerFactory.getUserType(params.type);
            return await obj.signin(params);

        } catch (error) {
            return new response(500, JSON.stringify(error));
        }

    }

    async updatePassword(params: any) {
        try {
            let obj: any = customerFactory.getUserType(params.type);
            return await obj.updatePassword(params);
        } catch (error) {
            return new response(500, JSON.stringify(error));
        }

    }

    async validateResetPasswordOtp(params: any) {
        try {
            let obj: any = customerFactory.getUserType(params.type);
            return await obj.validateResetPasswordOtp(params);
        } catch (error) {
            return new response(500, JSON.stringify(error));
        }

    }

    async listNotifications(params: any) {
        try {
            // var _validation = this.validateListNotification(params);
            // if(_validation.responseCode != 200){
            //     return _validation;
            // }
            // params.userID
            const _result: any = await userNotifications.find({ userID: params.user.userID });
            if (_result) {
                return new response(200, _result);
            }
            return new response(404, 'Record Not Found');

        } catch (error) {
            return new response(500, JSON.stringify(error));
        }

    }




    // validateListNotification(params:any){
    //     if(params.user.userID == undefined || params.user.userID == '' ){
    //         return new response(202,'');
    //     }
    //     return new response(200,'');
    // }

}

export default profileService