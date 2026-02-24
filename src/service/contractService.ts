import { randomUUID } from 'crypto';
import contract from '../entity/contract.js';
import contractTransaction from '../entity/contractTransaction.js';
import logger from '../utility/logger.js';
import request from '../utility/request.js';
import response from '../utility/response.js';
import env from 'dotenv'
import appModel from '../model/appModel.js';
env.config();

class contractService {

    async initializeContract(params: any) {
        try {
            const _res = await this.searchContract(params);
            if (_res.responseCode === 200) {
                return _res;
            }
            const _response = await this.getContractDetails(params);
            const _contract = new contract();
            _contract.chain = params.chain;
            _contract.contractAddress = params.address;
            _contract.abi = JSON.parse(_response.responseData.abi);
            let _events: any = [];

            _contract.abi.forEach((element: { type: string; }) => {
                if (element.type == 'event') {
                    _events.push(element);
                }
            });

            _contract.events = _events;

            _contract.name = _response.responseData.name;
            // if (params.appid)
            //     _contract.appID = params.appid;

            if (params.user.userID)
                _contract.customerID = params.user.userID;

            // if (params.appID)
            //     _contract.appID = params.appID;

            _contract.save();

            return new response(201, _contract);


        } catch (error) {
            return new response(500, JSON.stringify(error));
        }

    }

    async viewContracts(params: any) {
        try {
            const _result = await contract.find().select('name symbol chain contractAddress events');

            if (_result) {
                return new response(200, _result);
            }

            return new response(404, 'Record Not Found');
        } catch (error) {
            return new response(500, JSON.stringify(error));
        }

    }

    async searchContract(params: any) {
        try {
            const _result = await contract.findOne({ contractAddress: params.address }).select('name symbol chain contractAddress events appID');

            if (_result) {
                return new response(200, _result);
            }

            return new response(404, 'Record Not Found');
        } catch (error) {
            return new response(500, JSON.stringify(error));
        }

    }

    async initializeContractTransaction(params: any) {
        try {
            for await (const iterator of params.events) {
                const _contract = await contractTransaction.findOne({ id: params.contractAddress + '-' + iterator })
                if (!_contract) {
                    const _subTopic = new contractTransaction();
                    _subTopic.id = params.contractAddress + '-' + iterator;
                    _subTopic.contractAddress = params.contractAddress;
                    _subTopic.eventName = iterator;
                    _subTopic.lastSynced = new Date(new Date().toUTCString());
                    _subTopic.save();
                }
            }

            return new response(201, 'Record Created Successfully');

        } catch (error) {
            return new response(500, error);
        }

    }

    // Private functions
    async getContractDetails(params: any) {
        try {
            
            let _uri = process.env.BSCSCAN_URI! // this uri will be returned through a factory on the basis of params.chain
            _uri += '&address=' + params.address;
            const _req = new request();
            const _response: any = await _req.get(_uri);
            // logger.logData( _response.result[0].ContractName) ;
            // var _data = JSON.parse(_response.result);
            // logger.log('logging data')


            return new response(200, { name: _response.result[0].ContractName, abi: _response.result[0].ABI });
        } catch (error) {
            return new response(500, JSON.stringify(error));
        }

    }

}

export default contractService