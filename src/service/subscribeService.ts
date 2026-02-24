import { randomUUID } from 'crypto';
import contractTransaction from '../entity/contractTransaction.js';
import subscription from '../entity/subscription.js';
import realTimeTransaction from '../entity/realTime.js';

import logger from '../utility/logger.js';
import response from '../utility/response.js';
import realTimeService from './realTimeService.js';
import contractService from './contractService.js';

class subscribeService {

   async subscribe(params:any) {
        try{
            var _userSubscription = await subscription.findOne({userID:params.user.userID });
            if(!_userSubscription){
                const _subscribtion = new subscription();
                _subscribtion.id = randomUUID().toString();
                _subscribtion.subscriptions.push ({
                    contractAddress : params.contractAddress,
                    contractID : params.contractID,
                    contractName : params.contractName,
                    contractChain : params.contractChain,
                    events : params.events
                });
                _subscribtion.userID = params.user.userID;
                _subscribtion.createdAt = new Date().toUTCString();
                _subscribtion.updatedAt = new Date().toUTCString();
    
                await _subscribtion.save();
            }else{
                _userSubscription.subscriptions.push({
                    contractAddress : params.contractAddress,
                    contractID : params.contractID,
                    contractName : params.contractName,
                    contractChain : params.contractChain,
                    events : params.events
                });
                _userSubscription.save();
            }
            

            var _contract = new contractService();
            var _result = await _contract.initializeContractTransaction(params);

            if(_result.responseCode != 201)
                return _result;

            var _service = new realTimeService();
            _result = await _service.subscribeTopic(params);

            if(_result.responseCode != 201)
                return _result;
            
            return new response(200,'Success');
        }catch(e){
            logger.logData(e)
            return new response(500,e);
        }
       
    }

    async unSubscribe(params:any) {
        try{
            
            var _userSubscription = await subscription.findOne({userID:params.user.userID });
            if(_userSubscription){
                var _index = _userSubscription.subscriptions.indexOf((x:any)=>{
                    x.contractAddress = params.contractAddress
                })
                if (_index > -1) {
                    _userSubscription.subscriptions.splice(_index, 1); 
                  }
                _userSubscription.save();
                return new response(201,'Record Created Successfully');
            }
            
            return new response(404,'Record Not Found');
        }catch(error){
            return new response(500,JSON.stringify(error));
        }
       
    }

    async listSubscriptions(params:any) {
        try{
            var _res = await subscription.find({userID:params.user.userID });
            
            return new response(200,_res);
        }catch(e){
            logger.logData(e)
            return new response(500,e);
        }
       
    }

   

}

export default subscribeService