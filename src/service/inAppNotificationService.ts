import { randomUUID } from 'crypto';
import inAppNotificationModel from '../model/inAppNotificationModel.js';
import response from '../utility/response.js';

class inAppNotificationService {

    async sendInAppNotification(params: any) {
        try {
            let _inAppNotification = new inAppNotificationModel();
            let _response = _inAppNotification.validateInAppNotification(params)
            if (_response.responseCode == 200) {
                return await _inAppNotification.save(params);
            }
            return _response;
        } catch (error) {
            return new response(500, JSON.stringify(error));
        }

    }

    async viewInAppNotifications(params: any) {
        try {
            let _inAppNotificationModel = new inAppNotificationModel();
            return await _inAppNotificationModel.findAll(params);
        } catch (error) {
            return new response(500, JSON.stringify(error));
        }

    }

    async updateInAppNotifications(params: any) {
        try {
            let _inAppNotificationModel = new inAppNotificationModel();
            return await _inAppNotificationModel.updateOne(params);
        } catch (error) {
            return new response(500, JSON.stringify(error));
        }

    }


}

export default inAppNotificationService