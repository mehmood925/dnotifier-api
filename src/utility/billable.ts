import customer from "../entity/customer.js";
import response from "./response.js";
import enums from '../constant/enum.js';
import app from "../entity/app.js";
import appContract from "../entity/appContract.js";
import _enum from "../constant/enum.js";

class Billable {

    constructor() { }
    async checkMembership(params: any) {
        const _profile: any = await customer.findById(params.user.userID).select('_id planID nextBillingDate');
        if (!_profile) {
            return new response(404, 'Record Not Found');
        }
        const plan = enums.customerMembershipPlans.find((plan: any) => {
            return plan.id == _profile.planID ? plan : null
        })
        if (!plan) {
            return new response(612, 'You Do Not Have A Membership Plan');
        }
        if (new Date(Date.now()).getTime() >= new Date(_profile.nextBillingDate).getTime()) {
            return new response(613, 'Your Membership Has Been Expired');
        }
        return new response(200, { _plan: plan, _profile })
    }

    async checkApplicationRemainingQuota(params: any) {
        const _count: any = await app.count(
            {
                customerID: params._profile._id,
                $or: [{
                    state: _enum.appStateEnum.DRAFT
                }, {
                    state: _enum.appStateEnum.READY
                }, {
                    state: _enum.appStateEnum.LIVE
                }, {
                    state: _enum.appStateEnum.TERMINATED
                }],
            })
        if (_count >= parseInt(params._plan.number_of_applications)) {
            return new response(614, 'You Have Consumed Membership Quota To Create Applications');
        }
        return new response(200, 'Success')
    }

    async checkAppContractRemainingQuota(params: any) {
        const _apps: any = await app.find(
            {
                customerID: params._profile._id,
                $or: [{
                    state: _enum.appStateEnum.DRAFT
                }, {
                    state: _enum.appStateEnum.READY
                }, {
                    state: _enum.appStateEnum.LIVE
                }, {
                    state: _enum.appStateEnum.TERMINATED
                }],
            })
            .select("_id")
        let _numberOfContracts = 0
        await Promise.all(_apps.map(async (_app: any) => {
            const _appContractsCount: any = await appContract.count({ 
                appID: _app._id,
                $or: [{
                    state: _enum.appContractStateEnum.DRAFT
                }, {
                    state: _enum.appContractStateEnum.READY
                }, {
                    state: _enum.appContractStateEnum.LIVE
                }, {
                    state: _enum.appContractStateEnum.TERMINATED
                }],
            })
            _numberOfContracts += _appContractsCount
        }))

        if (_numberOfContracts >= parseInt(params._plan.number_of_contracts)) {
            return new response(615, 'You Have Consumed Membership Quota To Create Application Contracts');

        }
        // if (params.event.notificationTypes.length > params._plan.number_of_servers) {
        //     return new response(201, 'You cannot add more than allowed membership quota for Application Contracts Servers');
        // }

        return new response(200, 'Success')
    }

}

export default Billable
