import response from "../utility/response.js";
import enums from "../constant/enum.js"
import axios from "axios";
import Twitter from 'twitter';

class Faq {

    async getFaq() {
        try {
            return new response(200, enums.faqs);

        } catch (error) {
            return new response(500, error);
        }

    }

}

export default Faq