import ethereumModel from "../model/ethereumModel.js";
import polygonModel from "../model/polygonModel.js";
import bscModel from "../model/bscModel.js";

class scanFactory {
    static getScanType(type: string) {
        if (type == "ethereum") {
            return new ethereumModel();
        }
        else if (type == "polygon") {
            return new polygonModel();
        }
        else if (type == "bsc") {
            return new bscModel();
        }
    }
}

export default scanFactory;