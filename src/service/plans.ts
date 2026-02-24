import response from "../utility/response.js";
import enums from "../constant/enum.js";

class Plans {

    async getPlans() {
        try {
            const _plans: any = enums.customerMembershipPlans
            return new response(200, _plans);
        } catch (error) {
            return new response(500, error);
        }

    }

}

export default Plans