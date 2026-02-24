import axios from 'axios'
import logger from './logger.js';

class request{

    constructor(){}

    async get(uri:string){
        logger.log("request:"+uri);
        
        var response = await axios({
			url: uri,
			method: "get"
		});
       // logger.logData(response.data);
		return response.data;
    }

    async post(uri:string, data:any){
        var response = await axios(uri,data);
        logger.logData(response.data);
		return response.data;
    }

}

export default request