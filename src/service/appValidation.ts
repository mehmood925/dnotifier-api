import response from "../utility/response.js";
import enums from "../constant/enum.js"
import appCredentials from '../entity/appCredentials.js';
import app from "../entity/app.js";
import _enum from "../constant/enum.js";

class AppVAlidation {

    async validateApp(params:any) {
        try {
            const _appCreds = await appCredentials.findOne({
                secretKey: params.secretKey,
                _id: params.appId 
            });
            if (!_appCreds) {
                return new response(639, 'Application status cannot be verified')
            }
            const _appRecord = await app.findOne({
                _id: params.appId,
                //$or: [{
                //    state: _enum.appStateEnum.DRAFT
                //}, {
                //    state: _enum.appStateEnum.READY
                //}, {
//                    state: _enum.appStateEnum.LIVE
                //}, {
                //    state: _enum.appStateEnum.TERMINATED
                //}],
            });
            if (!_appRecord) {
                return new response(639, 'Application status cannot be verified');
            }
            if(_appRecord.appSecret !== params.appToken) {
                return new response(639, 'Application status cannot be verified');    
            }
            return new response(200, '');

        } catch (error) {
            return new response(500, error);
        }

    }

}

export default AppVAlidation