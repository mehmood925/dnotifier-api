import { randomUUID } from 'crypto';
import contract from '../entity/contract.js';
import realTimeTransaction from '../entity/realTime.js';
import logger from '../utility/logger.js';
import response from '../utility/response.js';

class realTimeService {

    async viewRealTimeTopics(params:any) {
        try{
           var _result = await contract.find().select('name symbol chain contractAddress events');
        
            if(_result){
                return new response(200,_result);
            }
            
            return new response(404,'Record Not Found');
        }catch(error){
            return new response(500,JSON.stringify(error));
        }
       
    }

    async subscribeTopic(params:any) {

        try{

            if(!params.contractAddress || !params.events){
                return new response(600,'JOI Validation Error');
            }
            for await (const iterator of params.events) {
                var _realTime = await realTimeTransaction.findOne({ id: params.contractAddress+'-'+iterator});
                if(_realTime){
                    if(!_realTime.users.find(params.user.userID)){
                        _realTime.users.push(params.user.userID);
                        _realTime.save();
                    }
                    
                }else{
                    var _realTimeTrx = new realTimeTransaction();
                    _realTimeTrx.id = params.contractAddress+'-'+iterator;
                    _realTimeTrx.users.push(params.user.userID);
                    _realTimeTrx.save();
                   // return new response(200,'');
                }
            }
            
            return new response(201,'Record Created Successfully');

            
           // return new response(201,'');
            
        }catch(error){
            return new response(500,error);
        }
       
    }

    async publishTopicNotification(params:any) {
        try{
            var _realTime = await realTimeTransaction.findOne({ id: params.contract.contractAddress+'-'+params.contract.eventName});
            if(_realTime && _realTime.users.length > 0){
                _realTime.users.forEach(element => {
                    if(element)
                    logger.log('sending push notification to the user:' + element)
                    logger.logData(params.notification)

                });
                return new response(200,'Success');
                
            }

            
            return new response(404,'Record Not Found');
            
        }catch(error){
            return new response(500,error);
        }
       
    }

}

export default realTimeService