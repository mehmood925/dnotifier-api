import customer from '../entity/customer.js';
import appModel from '../model/appModel.js';
import appSettingModel from '../model/appSettingModel.js';
import { validatePagination } from '../utility/paginationValidation.js';
import response from '../utility/response.js';
import enums from '../constant/enum.js';
import app from '../entity/app.js';
import appContract from '../entity/appContract.js';
//import Billable from '../utility/billable.js';
import contract from '../entity/contract.js';
import appCredentials from '../entity/appCredentials.js';
import _enum from '../constant/enum.js';
import bcrypt from 'bcryptjs'
import db from '../server.js';

class appService {

    async initializeApp(params: any) {
        try {
            // const _billable = new Billable();
            // const _membershipCheck = await _billable.checkMembership(params);
            // if (_membershipCheck.responseCode !== 200) {
            //     return new response(_membershipCheck.responseCode, _membershipCheck.responseData)
            // }
            // const _quotaCheck = await _billable.checkApplicationRemainingQuota(_membershipCheck.responseData);
            // if (_quotaCheck.responseCode !== 200) {
            //     return new response(_quotaCheck.responseCode, _quotaCheck.responseData)
            // }
            const _appRecord = await app.find({
                name: params.name,
                customerID: params.user.userID,
                $or: [{
                    state: _enum.appStateEnum.DRAFT
                }, {
                    state: _enum.appStateEnum.READY
                }, {
                    state: _enum.appStateEnum.LIVE
                }, {
                    state: _enum.appStateEnum.TERMINATED
                }],
            });
            if (_appRecord.length > 0) {
                return new response(621, 'App with same name already exists');
            }
            const _app = new appModel();
            const _appRes = await _app.createApp(params);
            return new response(_appRes.responseCode, _appRes.responseData)
        } catch (error) {
            return new response(500, JSON.stringify(error));
        }
    }

    async viewApps(params: any) {
        try {
            const _paginationValidation = validatePagination(params.page, params.limit)
            if (_paginationValidation.responseCode !== 200) {
                return new response(_paginationValidation.responseCode, _paginationValidation.responseData);
            }
            params.limit = _paginationValidation.responseData.limit
            params.offset = _paginationValidation.responseData.offset
            delete params.page
            const _app = new appModel();
            return await _app.findAll(params);
        } catch (error) {
            return new response(500, JSON.stringify(error));
        }
    }

    async viewTerminatedApps(params: any) {
        try {
            const _paginationValidation = validatePagination(params.page, params.limit)
            if (_paginationValidation.responseCode !== 200) {
                return new response(_paginationValidation.responseCode, _paginationValidation.responseData);
            }
            params.limit = _paginationValidation.responseData.limit
            params.offset = _paginationValidation.responseData.offset
            delete params.page
            const _app = new appModel();
            return await _app.findAllTerminated(params);
        } catch (error) {
            return new response(500, JSON.stringify(error));
        }
    }

    async viewSingleApp(params: any) {
        try {
            const _app = await app.findById(params.appID);
            if (!_app) {
                return new response(404, 'Record Not Found')
            }
            if (_app.customerID !== params.user.userID) {
                return new response(404, 'Record Not Found')
            }
            if (_app.state === _enum.appStateEnum.DELETED) {
                return new response(404, 'Record Not Found')
            }
            return new response(200, _app)
        } catch (error) {
            return new response(500, JSON.stringify(error));
        }
    }

    async viewAppsSummary(params: any) {
        try {
            const _profile: any = await customer.findById(params.user.userID).select('_id email planID');
            if (!_profile) {
                return new response(404, 'Record Not Found');
            }
            const _plans = enums.customerMembershipPlans
            let _selectedPlan: any = null
            _plans.forEach((plan: any) => {
                if (plan.id == _profile.planID) {
                    _selectedPlan = plan
                }
            });
            if (!_selectedPlan) {
                return new response(404, 'Record Not Found');
            }

            const _totalAppCount = await app.count({
                customerID: params.user.userID,
                $or: [{
                    state: _enum.appStateEnum.DRAFT
                }, {
                    state: _enum.appStateEnum.READY
                }, {
                    state: _enum.appStateEnum.LIVE
                }, {
                    state: _enum.appStateEnum.TERMINATED
                }],
            });
            const _totalActiveCount = await app.count({
                customerID: params.user.userID,
                state: _enum.appStateEnum.LIVE,
            });
            const _totalInactiveCount = _totalAppCount - _totalActiveCount;
            return new response(200, {
                allowedQuota: _selectedPlan.number_of_applications,
                totalCount: _totalAppCount,
                activeCount: _totalActiveCount,
                inactiveCount: _totalInactiveCount
            })
        } catch (error) {
            return new response(500, JSON.stringify(error));
        }
    }

    async viewAppCredentials(params: any) {
        try {
            const _profile: any = await customer.findOne({ _id: params.user.userID }).select('_id email password');
            if (!_profile) {
                return new response(404, 'Record Not Found');
            }

            if (!await bcrypt.compare(params.password, _profile.password)) {
                return new response(605, 'Incorrect Password');
            }
            const _app = await app.findById(params.appID);
            if (!_app) {
                return new response(404, 'Record Not Found')
            }
            if (_app.state === _enum.appStateEnum.DELETED) {
                return new response(404, 'Record Not Found')
            }
            if (_app.customerID !== params.user.userID) {
                return new response(404, 'Record Not Found')
            }
            const _appCreds = await appCredentials.findById(params.appID);
            if (!_appCreds) {
                return new response(404, 'Record Not Found')
            }

            return new response(200, _appCreds)
        } catch (error) {
            return new response(500, JSON.stringify(error));
        }
    }

    async deleteApp(params: any) {
        try {
            const _profile: any = await customer.findOne({ _id: params.user.userID }).select('_id email password');
            if (!_profile) {
                return new response(404, 'Record Not Found');
            }

            if (!await bcrypt.compare(params.password, _profile.password)) {
                return new response(605, 'Incorrect Password');
            }
            const _app = await app.findById(params.appID);
            if (!_app) {
                return new response(404, 'Record Not Found')
            }
            if (_app.customerID !== params.user.userID) {
                return new response(404, 'Record Not Found')
            }
            if (_app.state === _enum.appStateEnum.DELETED) {
                return new response(404, 'Record Not Found')
            }
            const _appContracts = await appContract.find({ appID: params.appID });
            if (_appContracts.length > 0) {

            }

            await app.updateOne({ _id: _app._id }, { state: enums.appStateEnum.DELETED, updatedAt: new Date().toUTCString() });
            _appContracts.forEach(async (_appContract: any) => {
                await appContract.updateOne({ _id: _appContract._id }, { state: enums.appContractStateEnum.DELETED, updatedAt: new Date().toUTCString() });
            })

            return new response(200, '');

        } catch (error) {
            return new response(500, JSON.stringify(error));
        }
    }

    async initializeAppContracts(params: any) {
        try {
            // const _billable = new Billable();
            // const _membershipCheck = await _billable.checkMembership(params);
            // if (_membershipCheck.responseCode !== 200) {
            //     return new response(_membershipCheck.responseCode, _membershipCheck.responseData)
            // }
            // _membershipCheck.responseData.event = params.event
            // const _quotaCheck = await _billable.checkAppContractRemainingQuota(_membershipCheck.responseData);
            // if (_quotaCheck.responseCode !== 200) {
            //     return new response(_quotaCheck.responseCode, _quotaCheck.responseData)
            // }
            const _app = new appModel();
            if ((await _app.checkAppOwnership(params)).responseCode == 200) {
                const _appContract = new appSettingModel();
                await _appContract.save(params);
                return new response(200, 'Success');
            }
            return new response(404, 'Record Not Found');
        } catch (error) {
            return new response(500, JSON.stringify(error));
        }
    }

    async viewAppContracts(params: any) {
        try {
            const _paginationValidation = validatePagination(params.page, params.limit)
            if (_paginationValidation.responseCode !== 200) {
                return new response(_paginationValidation.responseCode, _paginationValidation.responseData);
            }
            params.limit = _paginationValidation.responseData.limit
            params.offset = _paginationValidation.responseData.offset
            delete params.page

            const _app = new appModel();
            if ((await _app.checkAppOwnership(params)).responseCode == 200) {
                const _appContract = new appSettingModel();
                const _res = await _appContract.findAll(params);
                return _res;
            }
            return new response(404, 'Record Not Found');
        } catch (error) {
            return new response(500, JSON.stringify(error));
        }
    }

    async viewTerminatedAppContracts(params: any) {
        try {
            const _paginationValidation = validatePagination(params.page, params.limit)
            if (_paginationValidation.responseCode !== 200) {
                return new response(_paginationValidation.responseCode, _paginationValidation.responseData);
            }
            params.limit = _paginationValidation.responseData.limit
            params.offset = _paginationValidation.responseData.offset
            delete params.page

            const _app = new appModel();
            if ((await _app.checkAppOwnership(params)).responseCode == 200) {
                const _appContract = new appSettingModel();
                const _res = await _appContract.findAllTerminated(params);
                return _res;
            }
            return new response(404, 'Record Not Found');
        } catch (error) {
            return new response(500, JSON.stringify(error));
        }
    }

    async viewSingleAppContract(params: any) {
        try {
            const _app = new appModel();
            const _contract: any = await appContract.findById(params.contractID)
            if (!_contract) {
                return new response(404, '');
            }
            if (_contract.state === _enum.appContractStateEnum.DELETED) {
                return new response(404, '');
            }
            params.appID = _contract.appID
            if ((await _app.checkAppOwnership(params)).responseCode == 200) {
                return new response(200, _contract)
            }
            return new response(404, 'You dont own this contract');
        } catch (error) {
            return new response(500, JSON.stringify(error));
        }
    }

    async viewContractVariables(params: any) {
        try {
            const _contract: any = await contract.findOne({ contractAddress: params.contractID })
            if (!_contract) {
                return new response(404, '');
            }
            let _response: any = []
            _contract?.abi.forEach((event: any) => {
                if (event.type === 'event') {
                    let _obj: any = {}
                    _obj.name = event.name;
                    _obj.tags = [];
                    event.inputs.forEach((input: any) => {
                        _obj.tags.push(input.name)
                    });
                    _response.push(_obj)
                }
            });
            return new response(200, _response);
        } catch (error) {
            return new response(500, JSON.stringify(error));
        }
    }

    async editAppContracts(params: any) {
        try {
            if (params.target === 1) return new response(400, 'Invalid Option');
            const _appContract = await appContract.findById(params.contractID)
            if (!_appContract) {
                return new response(404, 'Record Not Found');
            }
            if (_appContract.state === _enum.appContractStateEnum.DELETED) {
                return new response(404, 'Record Not Found');
            }

            params.appID = _appContract?.appID;
            const _appModel = new appModel();
            let _app: any = await _appModel.checkAppOwnership(params);
            if (_app.responseCode !== 200) {
                return new response(404, 'Record Not Found');
            }
            _app = _app.responseData
            if (params.target === _enum.appContractStateEnum.LIVE) {
                // const _billable = new Billable();
                // const _membershipCheck = await _billable.checkMembership(params);
                // if (_membershipCheck.responseCode !== 200) {
                //     return new response(_membershipCheck.responseCode, _membershipCheck.responseData)
                // }
                if (_appContract.state === _enum.appContractStateEnum.DRAFT) {
                    return new response(629, 'Cannot Make Draft Contract Live');
                }
                if (_appContract.state === _enum.appContractStateEnum.LIVE) {
                    return new response(630, 'Contract Is Already Live');
                }

                const _response = await this.publishContract({
                    appID: _app.id,
                    contractID: _appContract._id
                });
                return new response(_response.responseCode, _response.responseData);

            } else if (params.target === _enum.appContractStateEnum.READY) {
                const _response = await this.configureContract({
                    _app,
                    _appContract,
                    contractEvents: params.contractEvents,
                    user: params.user
                });
                return new response(_response.responseCode, _response.responseData);

            } else {
                return new response(400, 'Invalid Option');

            }


        } catch (error) {

            return new response(500, JSON.stringify(error));
        }
    }

    async publishContract(params: any) {
        try {
            const session = await db.startSession();
            await session.withTransaction(async () => {
                await appContract.updateOne({ _id: params.contractID }, {
                    state: _enum.appContractStateEnum.LIVE,
                    updatedAt: new Date().toUTCString()
                }, { session: session });
                await app.updateOne({ _id: params.appID }, { state: _enum.appStateEnum.LIVE, updatedAt: new Date().toUTCString() }, { session: session });
            })
            session.endSession()
        } catch (error: any) {
            return new response(400, error.message)
        }

        return new response(200, 'Success');

    }
    async configureContract(params: any) {

        if (params._appContract.state === _enum.appContractStateEnum.LIVE) {
            const _appContracts: any = await appContract.find({
                appID: params._app._id,
                state: _enum.appContractStateEnum.LIVE,
            }).select('-contractEvents');
            if (!_appContracts) {
                return new response(608, "Could Not Process Due To A Technical Failure");
            }

            if (_appContracts.length === 1) {

                try {
                    const session = await db.startSession();
                    await session.withTransaction(async () => {
                        await appContract.updateOne({ _id: params._appContract._id }, {
                            state: _enum.appContractStateEnum.READY,
                            updatedAt: new Date().toUTCString()
                        }, { session: session });
                        await app.updateOne({ _id: params._app._id }, { state: enums.appStateEnum.READY, updatedAt: new Date().toUTCString() }, { session: session });
                    })
                    session.endSession()
                } catch (error: any) {
                    return new response(400, error.message)
                }
            } else {
                await appContract.updateOne({ _id: params._appContract._id }, { state: enums.appContractStateEnum.READY, updatedAt: new Date().toUTCString() });
            }

            return new response(200, 'Update Success')
        } else {
            if (!params.contractEvents) return new response(400, 'Body Not Provided');
            if (params.contractEvents.length === 0) return new response(400, 'Body Cannot be Empty Array');
            const _contract = await contract.findById(params._appContract?.contractID);

            //extracting tags of contract events
            let _tags: any = []
            _contract?.abi.forEach((event: any) => {
                if (event.type === 'event') {
                    let _obj: any = {}
                    _obj.name = event.name;
                    _obj.tags = [];
                    event.inputs.forEach((input: any) => {
                        _obj.tags.push(input.name)
                    });
                    _tags.push(_obj)
                }
            });

            //extracting smart contract and requested event names
            const _contractEventNames: any = []
            _contract?.events.forEach((event: any) => _contractEventNames.push(event.name));
            const _requestContractEventNames: any = []
            params.contractEvents.forEach((event: any) => _requestContractEventNames.push(event.name));


            //check duplication in requested event names
            const duplicationCheck = _requestContractEventNames.filter((item: any, index: any) => _requestContractEventNames.indexOf(item) !== index)
            if (duplicationCheck.length > 0) {
                return new response(619, 'Repeated Names identified');
            }
            // checking requested event names with contract event names and event channels with enum
            const _eventPass = params.contractEvents.every((event: any) => _contractEventNames.includes(event.name) && event.notificationTypes.every((notificationType: any) => enums.allowedChannels.includes(notificationType.type)));
            if (!_eventPass) {
                return new response(618, 'Invalid name or channel provided for one of the event');
            }

            // checking channel names with billing
            const _membership = await customer.findById(params.user.userID).select('planID')
            if (!_membership) return new response(612, 'You Do Not Have A Membership Plan')
            const _plan = enums.customerMembershipPlans.find((plan: any) => {
                return plan.id == _membership.planID ? plan : null
            })
            if (!_plan) return new response(612, 'You Do Not Have A Membership Plan')
            let _eventChannels: any = true
            let _eventTags: any = true

            // validation of channels according to plan and supported tags
            params.contractEvents.forEach((event: any) => {
                event.notificationTypes.forEach((notificationType: any) => {
                    if (!_plan.supported_channels.includes(notificationType.type)) {
                        _eventChannels = false
                    }
                    const _string = notificationType.text.match(/#\w+/g);
                    if (_string) {
                        _tags.forEach((_event: any) => {
                            if (_event.name === event.name) {
                                _string.forEach((_tag: any) => {
                                    if (!_event.tags.includes(_tag.slice(1))) _eventTags = false
                                });
                            }
                        });
                    }
                });
            });
            if (!_eventChannels) {
                return new response(633, 'Requested Channel Not Included In Current Membership Plan');
            }
            if (!_eventTags) {
                return new response(634, 'Unsupported Tags Found');
            }

            //check duplication of channel names in each event
            let channelNameBool = false
            const eventNamesCheck = params.contractEvents.filter((event: any, index: any) => {
                const _channelNames: any = []
                event.notificationTypes.forEach((channel: any) => _channelNames.push(channel.type));
                const channelNameDuplicationCheck = _channelNames.filter((item: any, index: any) => _channelNames.indexOf(item) !== index)
                if (channelNameDuplicationCheck.length > 0) {
                    channelNameBool = true
                }
            })
            if (eventNamesCheck.length > 0 || channelNameBool) {
                return new response(619, 'Repeated Channel names identified');
            }

            // give field isConfigured = true
            params.contractEvents.forEach((event: any) => {
                event.isConfigured = true
                event.notificationTypes.forEach((channel: any) => {
                    if (channel.type === 'discord' || channel.type === 'telegram') {
                        let _text = channel.text;
                        channel.convertedText = this.processDiscordEnrichedText(_text);
                    }
                });
            });

            params.configuredEvents = params.contractEvents.length

            if (params._app.state === _enum.appStateEnum.DRAFT) {
                params._app.state = _enum.appStateEnum.READY;
            }

            const _appContracts: any = await appContract.find({
                appID: params._app._id,
                $or: [{
                    state: _enum.appStateEnum.DRAFT
                }, {
                    state: _enum.appStateEnum.READY
                }, {
                    state: _enum.appStateEnum.LIVE

                }, {
                    state: _enum.appStateEnum.TERMINATED
                }],
            }).select('-contractEvents');
            if (!_appContracts) {
                return new response(608, "Could Not Process Due To A Technical Failure");
            }

            if (_appContracts.length === 1) {

                try {
                    const session = await db.startSession();
                    await session.withTransaction(async () => {
                        await appContract.updateOne({ _id: params._appContract._id }, {
                            contractEvents: params.contractEvents,
                            state: _enum.appContractStateEnum.READY,
                            configuredEvents: params.configuredEvents,
                            updatedAt: new Date().toUTCString()
                        }, { session: session });
                        await app.updateOne({ _id: params._app._id }, { state: enums.appStateEnum.READY, updatedAt: new Date().toUTCString() }, { session: session });
                    })
                    session.endSession()
                } catch (error: any) {
                    return new response(400, error.message)
                }
            } else {
                // check if any of the contract is live. if no, update both, else update only contract
                const _check = _appContracts.some((_contract: any) => _contract.state === enums.appContractStateEnum.LIVE)
                if (_check) {
                    await appContract.updateOne({ _id: params._appContract._id }, {
                        contractEvents: params.contractEvents,
                        state: _enum.appContractStateEnum.READY,
                        configuredEvents: params.configuredEvents,
                        updatedAt: new Date().toUTCString()
                    })
                }
                else {
                    try {
                        const session = await db.startSession();
                        await session.withTransaction(async () => {
                            await appContract.updateOne({ _id: params._appContract._id }, {
                                contractEvents: params.contractEvents,
                                state: _enum.appContractStateEnum.READY,
                                configuredEvents: params.configuredEvents,
                                updatedAt: new Date().toUTCString()
                            }, { session: session });
                            await app.updateOne({ _id: params._app._id }, { state: enums.appStateEnum.READY, updatedAt: new Date().toUTCString() }, { session: session });
                        })
                        session.endSession()
                    } catch (error: any) {
                        return new response(400, error.message)
                    }
                }
            }

            return new response(200, 'Update Success');
        }
    }

    processDiscordEnrichedText(params: any) {
        params = params.replace(/<p>/g, "");
        params = params.replace(/<\/p>/g, "");
        params = params.replace(/&nsbp;/g, "");
        params = params.replace(/<strong>/g, "**");
        params = params.replace(/<\/strong>/g, "**");
        params = params.replace(/<em>/g, "*");
        params = params.replace(/<\/em>/g, "*");
        params = params.replace(/<ins>/g, "__");
        params = params.replace(/<\/ins>/g, "__");
        params = params.replace(/<del>/g, "~~");
        params = params.replace(/<\/del>/g, "~~");
        params = params.replace(/<code>/g, "`");
        params = params.replace(/<\/code>/g, "`");
        params = params.replace(/<blockquote>/g, "> ");
        params = params.replace(/<\/blockquote>/g, "");
        params = params.replace(/<pre>/g, "```");
        params = params.replace(/<\/pre>/g, "```");
        params = params.replace(/<ul>/g, "-");
        params = params.replace(/<li>/g, " ");
        params = params.replace(/<\/li>/g, "");
        params = params.replace(/<\/ul>/g, "");
        params = params.replace(/<h1>/g, "# ");
        params = params.replace(/<h2>/g, "## ");
        params = params.replace(/<h3>/g, "### ");
        params = params.replace(/<\/h1>/g, "");
        params = params.replace(/<\/h2>/g, "");
        params = params.replace(/<\/h3>/g, "");

        return params;
    }

    async deleteAppContract(params: any) {
        try {
            const _profile: any = await customer.findOne({ _id: params.user.userID }).select('_id email password');
            if (!_profile) {
                return new response(404, 'Record Not Found');
            }

            if (!await bcrypt.compare(params.password, _profile.password)) {
                return new response(605, 'Incorrect Password');
            }
            const _appContract = await appContract.findById(params.contractID)
            if (!_appContract) {
                return new response(404, 'Record Not Found');
            }
            if (_appContract.state === _enum.appContractStateEnum.DELETED) {
                return new response(404, 'Record Not Found');
            }
            params.appID = _appContract?.appID;
            const _appModel = new appModel();
            let _app: any = await _appModel.checkAppOwnership(params);
            if (_app.responseCode !== 200) {
                return new response(404, 'Record Not Found');
            }
            _app = _app.responseData
            const _appContracts: any = await appContract.find({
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
            }).select('-contractEvents');
            if (!_appContracts) {
                return new response(631, "Could Not Delete At The Moment. Please Try Later");
            }

            if (_appContracts.length === 1) {
                if (_app.state === _enum.appStateEnum.LIVE) {
                    _app.state = _enum.appStateEnum.READY
                }
                try {
                    const session = await db.startSession();
                    await session.withTransaction(async () => {
                        await appContract.updateOne({ _id: _appContract._id }, {
                            state: _enum.appContractStateEnum.DELETED,
                            updatedAt: new Date().toUTCString()
                        }, { session: session });
                        await app.updateOne({ _id: _app._id }, { state: _app.state, updatedAt: new Date().toUTCString() }, { session: session });
                    })
                    session.endSession()
                } catch (error: any) {
                    return new response(400, error.message)
                }
            } else {
                await appContract.updateOne({ _id: _appContract._id }, { state: enums.appContractStateEnum.DELETED, updatedAt: new Date().toUTCString() });
            }

            return new response(200, 'Success');


        } catch (error) {
            return new response(500, JSON.stringify(error));
        }
    }


}
export default appService