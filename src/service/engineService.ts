import response from "../utility/response.js";
import contractTransaction from "../entity/contractTransaction.js";
import realTimeService from "./realTimeService.js";
import scanFactory from '../factory/scanFactory.js';
import Web3 from "web3";
import contract from "../entity/contract.js";
import abi from "../abi/lokr.js";
import logger from "../utility/logger.js";
import urlFactory from "../utility/url.js";

import axios from "axios";
import Twitter from 'twitter';
import appContract from "../entity/appContract.js";
import _enum from "../constant/enum.js";
import Channel from './channels.js'
import app from "../entity/app.js";
import channelCredentials from "../entity/channelCredentials.js";
import messageSendingFactory from "../factory/channelMessageFactory.js";
// //const web3 = new Web3('https://rpc.ankr.com/eth');
// const web3 = new Web3('https://data-seed-prebsc-2-s2.binance.org:8545');

// //ENTER SMART CONTRACT ADDRESS BELOW. see abi.js if you want to modify the abi

// //const CONTRACT_ADDRESS = "0x38Bbf2416F8DBCaF2a9fd078f57796377aC45b86" //"0xbdb30bc03d542154b0920a8a3949aecf9cb827ce"; // Nitro Lkr Contract
// const CONTRACT_ADDRESS = "0x82f3a40F7085A3041f3278d2df5d2dB78EF2647B"; // Nitro Lkr Contract

const CONTRACT_ABI: any = [{ "inputs": [], "stateMutability": "nonpayable", "type": "constructor" }, { "anonymous": false, "inputs": [{ "indexed": true, "internalType": "string", "name": "listName", "type": "string" }, { "indexed": true, "internalType": "uint256", "name": "baseAllowed", "type": "uint256" }, { "indexed": false, "internalType": "uint256", "name": "price", "type": "uint256" }, { "indexed": true, "internalType": "uint256", "name": "index", "type": "uint256" }], "name": "AllowlistAdded", "type": "event" }, { "anonymous": false, "inputs": [{ "indexed": true, "internalType": "address", "name": "owner", "type": "address" }, { "indexed": true, "internalType": "address", "name": "approved", "type": "address" }, { "indexed": true, "internalType": "uint256", "name": "tokenId", "type": "uint256" }], "name": "Approval", "type": "event" }, { "anonymous": false, "inputs": [{ "indexed": true, "internalType": "address", "name": "owner", "type": "address" }, { "indexed": true, "internalType": "address", "name": "operator", "type": "address" }, { "indexed": false, "internalType": "bool", "name": "approved", "type": "bool" }], "name": "ApprovalForAll", "type": "event" }, { "anonymous": false, "inputs": [], "name": "MintingPaused", "type": "event" }, { "anonymous": false, "inputs": [], "name": "MintingUnpaused", "type": "event" }, { "anonymous": false, "inputs": [{ "indexed": true, "internalType": "address", "name": "previousOwner", "type": "address" }, { "indexed": true, "internalType": "address", "name": "newOwner", "type": "address" }], "name": "OwnershipTransferred", "type": "event" }, { "anonymous": false, "inputs": [{ "indexed": false, "internalType": "address", "name": "", "type": "address" }, { "indexed": false, "internalType": "uint256", "name": "", "type": "uint256" }], "name": "Received", "type": "event" }, { "anonymous": false, "inputs": [{ "indexed": false, "internalType": "bool", "name": "oldStatus", "type": "bool" }, { "indexed": false, "internalType": "bool", "name": "newStatus", "type": "bool" }], "name": "SetPublicMinting", "type": "event" }, { "anonymous": false, "inputs": [{ "indexed": true, "internalType": "uint256", "name": "supply", "type": "uint256" }], "name": "SupplyChanged", "type": "event" }, { "anonymous": false, "inputs": [{ "indexed": true, "internalType": "address", "name": "from", "type": "address" }, { "indexed": true, "internalType": "address", "name": "to", "type": "address" }, { "indexed": true, "internalType": "uint256", "name": "tokenId", "type": "uint256" }], "name": "Transfer", "type": "event" }, { "anonymous": false, "inputs": [{ "indexed": true, "internalType": "address", "name": "account", "type": "address" }, { "indexed": true, "internalType": "uint256", "name": "pricePerMint", "type": "uint256" }, { "indexed": true, "internalType": "string", "name": "listName", "type": "string" }, { "indexed": false, "internalType": "uint256", "name": "quantity", "type": "uint256" }], "name": "UserMinted", "type": "event" }, { "inputs": [], "name": "_totalSupply", "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }], "stateMutability": "view", "type": "function" }, { "inputs": [{ "internalType": "uint256", "name": "listIndex", "type": "uint256" }, { "internalType": "address[]", "name": "accounts", "type": "address[]" }, { "internalType": "uint256[]", "name": "maxAllowed", "type": "uint256[]" }], "name": "addToAllowlist", "outputs": [], "stateMutability": "nonpayable", "type": "function" }, { "inputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }], "name": "allowlists", "outputs": [{ "internalType": "string", "name": "listName", "type": "string" }, { "internalType": "uint256", "name": "baseAllowed", "type": "uint256" }, { "internalType": "uint256", "name": "price", "type": "uint256" }], "stateMutability": "view", "type": "function" }, { "inputs": [{ "internalType": "address", "name": "to", "type": "address" }, { "internalType": "uint256", "name": "tokenId", "type": "uint256" }], "name": "approve", "outputs": [], "stateMutability": "nonpayable", "type": "function" }, { "inputs": [], "name": "availableTokenCount", "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }], "stateMutability": "view", "type": "function" }, { "inputs": [{ "internalType": "address", "name": "owner", "type": "address" }], "name": "balanceOf", "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }], "stateMutability": "view", "type": "function" }, { "inputs": [{ "internalType": "string[]", "name": "listNames", "type": "string[]" }, { "internalType": "uint256[]", "name": "baseAllowed", "type": "uint256[]" }, { "internalType": "uint256[]", "name": "prices", "type": "uint256[]" }], "name": "createAllowlists", "outputs": [], "stateMutability": "nonpayable", "type": "function" }, { "inputs": [], "name": "currentList", "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }], "stateMutability": "view", "type": "function" }, { "inputs": [{ "internalType": "string", "name": "listName", "type": "string" }], "name": "getAllowlistIndex", "outputs": [{ "internalType": "uint256", "name": "listIndex", "type": "uint256" }], "stateMutability": "view", "type": "function" }, { "inputs": [{ "internalType": "uint256", "name": "tokenId", "type": "uint256" }], "name": "getApproved", "outputs": [{ "internalType": "address", "name": "", "type": "address" }], "stateMutability": "view", "type": "function" }, { "inputs": [], "name": "getBaseURI", "outputs": [{ "internalType": "string", "name": "", "type": "string" }], "stateMutability": "view", "type": "function" }, { "inputs": [], "name": "getCurrentList", "outputs": [{ "internalType": "string", "name": "", "type": "string" }], "stateMutability": "view", "type": "function" }, { "inputs": [], "name": "getIsMetaLocked", "outputs": [{ "internalType": "bool", "name": "isMetaLocked", "type": "bool" }], "stateMutability": "view", "type": "function" }, { "inputs": [{ "internalType": "address", "name": "account", "type": "address" }], "name": "getMaxMintsAllowed", "outputs": [{ "internalType": "uint256", "name": "allowed", "type": "uint256" }], "stateMutability": "view", "type": "function" }, { "inputs": [], "name": "getNumberOfLists", "outputs": [{ "internalType": "uint256", "name": "listsLength", "type": "uint256" }], "stateMutability": "view", "type": "function" }, { "inputs": [], "name": "getPricePerMint", "outputs": [{ "internalType": "uint256", "name": "pricePerMint", "type": "uint256" }], "stateMutability": "view", "type": "function" }, { "inputs": [{ "internalType": "address", "name": "owner", "type": "address" }, { "internalType": "address", "name": "operator", "type": "address" }], "name": "isApprovedForAll", "outputs": [{ "internalType": "bool", "name": "", "type": "bool" }], "stateMutability": "view", "type": "function" }, { "inputs": [{ "internalType": "string", "name": "", "type": "string" }], "name": "listIndices", "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }], "stateMutability": "view", "type": "function" }, { "inputs": [], "name": "lockMetaData", "outputs": [], "stateMutability": "nonpayable", "type": "function" }, { "inputs": [{ "internalType": "uint256", "name": "_quantity", "type": "uint256" }], "name": "mintCars", "outputs": [], "stateMutability": "payable", "type": "function" }, { "inputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }, { "internalType": "address", "name": "", "type": "address" }], "name": "mintableQuantity", "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }], "stateMutability": "view", "type": "function" }, { "inputs": [], "name": "mintingPaused", "outputs": [{ "internalType": "bool", "name": "", "type": "bool" }], "stateMutability": "view", "type": "function" }, { "inputs": [], "name": "name", "outputs": [{ "internalType": "string", "name": "", "type": "string" }], "stateMutability": "view", "type": "function" }, { "inputs": [], "name": "owner", "outputs": [{ "internalType": "address", "name": "", "type": "address" }], "stateMutability": "view", "type": "function" }, { "inputs": [{ "internalType": "uint256", "name": "tokenId", "type": "uint256" }], "name": "ownerOf", "outputs": [{ "internalType": "address", "name": "", "type": "address" }], "stateMutability": "view", "type": "function" }, { "inputs": [], "name": "pauseMinting", "outputs": [], "stateMutability": "nonpayable", "type": "function" }, { "inputs": [], "name": "provenanceHash", "outputs": [{ "internalType": "string", "name": "", "type": "string" }], "stateMutability": "view", "type": "function" }, { "inputs": [], "name": "publicMint", "outputs": [{ "internalType": "bool", "name": "", "type": "bool" }], "stateMutability": "view", "type": "function" }, { "inputs": [], "name": "publicMintPrice", "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }], "stateMutability": "view", "type": "function" }, { "inputs": [{ "internalType": "uint256", "name": "listIndex", "type": "uint256" }, { "internalType": "address", "name": "account", "type": "address" }], "name": "removeFromAllowlist", "outputs": [], "stateMutability": "nonpayable", "type": "function" }, { "inputs": [], "name": "renounceOwnership", "outputs": [], "stateMutability": "nonpayable", "type": "function" }, { "inputs": [], "name": "reveal", "outputs": [], "stateMutability": "nonpayable", "type": "function" }, { "inputs": [{ "internalType": "address", "name": "from", "type": "address" }, { "internalType": "address", "name": "to", "type": "address" }, { "internalType": "uint256", "name": "tokenId", "type": "uint256" }], "name": "safeTransferFrom", "outputs": [], "stateMutability": "nonpayable", "type": "function" }, { "inputs": [{ "internalType": "address", "name": "from", "type": "address" }, { "internalType": "address", "name": "to", "type": "address" }, { "internalType": "uint256", "name": "tokenId", "type": "uint256" }, { "internalType": "bytes", "name": "data", "type": "bytes" }], "name": "safeTransferFrom", "outputs": [], "stateMutability": "nonpayable", "type": "function" }, { "inputs": [{ "internalType": "address", "name": "operator", "type": "address" }, { "internalType": "bool", "name": "approved", "type": "bool" }], "name": "setApprovalForAll", "outputs": [], "stateMutability": "nonpayable", "type": "function" }, { "inputs": [{ "internalType": "string", "name": "_baseURI", "type": "string" }], "name": "setBaseURI", "outputs": [], "stateMutability": "nonpayable", "type": "function" }, { "inputs": [{ "internalType": "uint256", "name": "listIndex", "type": "uint256" }], "name": "setCurrentList", "outputs": [], "stateMutability": "nonpayable", "type": "function" }, { "inputs": [{ "internalType": "string", "name": "_hiddenCarURI", "type": "string" }], "name": "setHiddenCarURI", "outputs": [], "stateMutability": "nonpayable", "type": "function" }, { "inputs": [], "name": "setNextList", "outputs": [], "stateMutability": "nonpayable", "type": "function" }, { "inputs": [{ "internalType": "bool", "name": "newStatus", "type": "bool" }], "name": "setPublicMinting", "outputs": [], "stateMutability": "nonpayable", "type": "function" }, {
    "inputs": [{ "internalType": "bytes4", "name": "interfaceId", "type": "bytes4" }],
    "name": "supportsInterface", "outputs": [{ "internalType": "bool", "name": "", "type": "bool" }], "stateMutability": "view", "type": "function"
}, { "inputs": [], "name": "symbol", "outputs": [{ "internalType": "string", "name": "", "type": "string" }], "stateMutability": "view", "type": "function" }, { "inputs": [{ "internalType": "uint256", "name": "index", "type": "uint256" }], "name": "tokenByIndex", "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }], "stateMutability": "view", "type": "function" }, { "inputs": [], "name": "tokenCount", "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }], "stateMutability": "view", "type": "function" }, { "inputs": [{ "internalType": "address", "name": "owner", "type": "address" }, { "internalType": "uint256", "name": "index", "type": "uint256" }], "name": "tokenOfOwnerByIndex", "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }], "stateMutability": "view", "type": "function" }, { "inputs": [{ "internalType": "uint256", "name": "_tokenId", "type": "uint256" }], "name": "tokenURI", "outputs": [{ "internalType": "string", "name": "", "type": "string" }], "stateMutability": "view", "type": "function" }, { "inputs": [], "name": "totalSupply", "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }], "stateMutability": "view", "type": "function" }, { "inputs": [{ "internalType": "address", "name": "from", "type": "address" }, { "internalType": "address", "name": "to", "type": "address" }, { "internalType": "uint256", "name": "tokenId", "type": "uint256" }], "name": "transferFrom", "outputs": [], "stateMutability": "nonpayable", "type": "function" }, { "inputs": [{ "internalType": "address", "name": "newOwner", "type": "address" }], "name": "transferOwnership", "outputs": [], "stateMutability": "nonpayable", "type": "function" }, { "inputs": [], "name": "unPauseMinting", "outputs": [], "stateMutability": "nonpayable", "type": "function" }, { "inputs": [{ "internalType": "uint256", "name": "amount", "type": "uint256" }], "name": "withdrawETH", "outputs": [], "stateMutability": "nonpayable", "type": "function" }, { "stateMutability": "payable", "type": "receive" }]
// const contract = new web3.eth.Contract(CONTRACT_ABI, CONTRACT_ADDRESS);

class engineService {

    async getPendingNotifications(params: any) {
        try {

            var _result = await contractTransaction.find();
            logger.logData(_result)
            for await (const iterator of _result) {
                var _data: any = await contract.findOne({ contractAddress: iterator.contractAddress }).select('chain abi');
                //logger.log('_data')

                //logger.logData(JSON.stringify(_data?.abi))
                _data.abi = JSON.stringify(_data?.abi);
                // send message to queue
                // iterator.contractAddress
                // iterator.event
                // _data.ABI
                // _data.chain

                var _notification: any = await this._getContractEvents(iterator, _data);
                if (_notification.length > -1) {
                    logger.log('we recevied the notifications!!!')
                    return await new realTimeService().publishTopicNotification({ contrac: iterator, notification: _notification });

                }
                // 
            }

            return new response(200, 'Success');
        } catch (error) {
            return new response(500, JSON.stringify(error));
        }

    }

    async _getContractEvents(notification: any, contractData: any) {
        try {
            const _CONTRACT_ABI: any = JSON.parse(contractData.abi);
            const web3 = new Web3(new urlFactory().getURI(contractData.chain)); //https://rpc.ankr.com/eth

            let latest_block = await web3.eth.getBlockNumber();
            if (latest_block == notification.lastBlockSynced) return;

            if (!notification.lastBlockSynced) notification.lastBlockSynced = latest_block - 100;

            if (notification.lastBlockSynced < (latest_block - 100)) {
                notification.lastBlockSynced = latest_block - 100
            }

            var contract = new web3.eth.Contract(_CONTRACT_ABI, notification.contractAddress);

            const events = await contract.getPastEvents(
                notification.eventName, // change if your looking for a different event
                {
                    fromBlock: notification.lastBlockSynced,
                    toBlock: 'latest',
                    //  filter: { from: '0xf45ef8c74abaca5185a35deac9d43139da79be1a' },
                }
            );

            //updating contract transaction in database
            notification.lastBlockSynced = latest_block;
            notification.lastSynced = new Date().toUTCString();
            notification.save();

            return events;
        }
        catch (err) {
            return err;
        }
    }

    async processNotifications(params: any) {
        try {
            let _currentTime = new Date(new Date()).getTime()
            let _offsetMark = 1000 * 60 * params.mark
            let _searchMark = _currentTime - _offsetMark

            const _liveContracts = await appContract.find({
                state: _enum.appContractStateEnum.LIVE,
                lastScannedAt: {
                    $lte: _searchMark
                }
            })
                .sort({ lastScannedAt: 1 })
                .limit(1);
            if (_liveContracts.length === 0) {
                console.log("Live Events length ", _liveContracts.length)
                return new response(200, '')
            }
            console.log({ id: _liveContracts[0]._id })
            const _response: any = await this.processContract(_liveContracts[0])
            if (_response.responseCode !== 200) {
                console.log("response for processContract ", _response)
            }
            return new response(200, '')
        } catch (error) {
            console.log(error)
            return new response(500, error);
        }

    }

    async processContract(params: any) {
        let _contract = params

        let _credentialsData: any = await this.getChannelCredentials(_contract.appID)

        if (_credentialsData.responseCode !== 200) {
            console.log("response for channel credentials ", _credentialsData)
            return new response(200, '')
        }
        _credentialsData = _credentialsData.responseData
        console.log({_credentialsData})

        let _contractABI = await this.getContractABI(_contract.contractID)

        if (_contractABI.responseCode !== 200) {
            console.log("response for smart contract abi ", _contractABI)
            return new response(200, '')
        }
        _contractABI = _contractABI.responseData

        const _response: any = await this.processContractOnChain({
            _contract,
            _contractABI,
            _credentialsData
        });

        if (_response.responseCode !== 200) {
            console.log("response for process contract on chain ", _response)
            return new response(_response.responseCode, _response.responseData)
        }
        return new response(_response.responseCode, _response.responseData)


    }

    async getChannelCredentials(params: any) {
        const _app = await app.findById(params);
        if (!_app) return new response(404, 'app not found')
        const _credentials = await channelCredentials.find({ customerID: _app.customerID })
        if (!_credentials) return new response(404, 'credentials data found null/undefined')
        if (_credentials.length == 0) return new response(404, 'credentials data found empty array')
        return new response(200, _credentials)
    }

    async getContractABI(params: any) {
        const _smartContract: any = await contract.findById(params);

        if (!_smartContract) return new response(404, 'smart contract not found')
        return new response(200, _smartContract.abi)
    }

    async processContractOnChain(params: any) {
        try {
            let _contract = params._contract;
            let _channel = new Channel()
            let _scanResult: any
            for (let event of _contract.contractEvents) {
                _scanResult = {}                
                _scanResult = await this.scanContractOnBlockchain({
                    eventName: event.name,
                    chain: _contract.chain,
                    smartContractAddress: _contract.contractAddress,
                    abi: params._contractABI,
                    lastBlock: _contract.lastBlock
                })
                if (_scanResult.responseCode !== 200) {
                    console.log("scan smart contract on blockchain response ", _scanResult)
                    continue
                }
                _scanResult = _scanResult.responseData
                console.log({
                    name: _scanResult.params.name,
                    eventBlockNumber: _scanResult.events[0].blockNumber,
                    latest_block: _scanResult.latest_block,
                    lastBlockSynced: _scanResult.params.lastBlockSynced,
                    lastSynced: _scanResult.params.lastSynced
                })

                let _sendMessageResponse: any = await this.sendMessagesOnChannels({
                    _scanResult,
                    event,
                    _credentialsData: params._credentialsData,
                    _channel
                });
                if (_sendMessageResponse._responseCode !== 200) {
                    console.log("send message on channels response ", _sendMessageResponse)
                    return new response(_sendMessageResponse._responseCode, _sendMessageResponse._responseData)
                }

            }
            await appContract.updateOne({
                _id: _contract._id,
            }, {
                lastBlock: _scanResult?.params?.lastBlockSynced ? _scanResult?.params?.lastBlockSynced : _contract.lastBlock,
                lastScannedAt: new Date(Date.now()).getTime(),
                updatedAt:  new Date().toUTCString(),
            });

            return new response(200, '')
        }
        catch (error: any) {
            return new response(500, JSON.stringify(error.message))
        }
    }

    async scanContractOnBlockchain(params: any) {
        let _chainModel: any = scanFactory.getScanType(params.chain);
        let _chainResponse = await _chainModel.scan({
            name: params.eventName,
            contractAddress: params.smartContractAddress,
            abi: params.abi,
            chain: params.chain,
            lastBlockSynced: params.lastBlock,
        })

        if (_chainResponse.events.length === 0) {
            return new response(404, 'no events triggered on blockchain in this block range')
        }
        return new response(200, _chainResponse)

    }

    async sendMessagesOnChannels(params: any) {
        try {
            await Promise.all(params._scanResult.events.map(async (event: any) => {
                await Promise.all(params.event.notificationTypes.map(async (channel: any) => {
                    let _messageFactory: any = messageSendingFactory.getMessageMedium(channel.type);
                    if (_messageFactory === 'invalid') return new response(400, 'Invalid Message Channel');
                    console.log({chennel: channel.type})
                    console.log({factory: _messageFactory})
                    await _messageFactory.sendMessage({
                        _credentialsData: params._credentialsData,
                        channel,
                        event,
                        _channel: params._channel
                    });
                }))

            }));
            return new response(200, '')
        }
        catch (error: any) {
            return new response(500, JSON.stringify(error.message))
        }

    }

}

export default engineService