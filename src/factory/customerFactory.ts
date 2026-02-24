import customerModel from "../model/customerModel.js";
import userModel from "../model/userModel.js";

class customerFactory{
   static getUserType(type:String){
        if(type == "user"){
            return new userModel();
        }
        else if(type =="customer"){
            return new customerModel();
        }
    }
}

export default customerFactory;