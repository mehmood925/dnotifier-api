import response from "../utility/response.js";
import axios from "axios";
import Stripe from 'stripe';
import customer from "../entity/customer.js";
import paymentDetails from "../entity/paymentDetails.js";
import smartContractsTransactions from "../entity/smartContractsTransactions.js";
import enums from "../constant/enum.js";
import app from "../entity/app.js";

// Initialize Stripe with your API key
const stripe = new Stripe('', {
    apiVersion: '2022-11-15',
});

class ContractTransactionDetails {


    async addData(params: any) {
        try {
            const _insertionArray: any = []
            const _intervals = this.getIntervals()
            params.current_month_cost_by_app.forEach((app: any) => {
                let _iterations = Math.floor(app.request_count / _intervals.current_month_intervals.length);
                //   console.log({_iterations})
                // console.log({intervals:_intervals.current_month_intervals.length})
                _intervals.current_month_intervals.forEach((interval: any, index: any) => {
                    //    console.log(new Date(interval).toUTCString())
                    const _arr: any = []
                    //  console.log("loop of 0 - iterations " , app.name)
                    for (let i = 0; i < _iterations; i++) {
                        const _record: any = new smartContractsTransactions();
                        _record.customerID = params.user.userID;
                        _record.appName = app.name;
                        _record.contractAddress = 'someAddress';
                        _record.eventName = 'someevent';
                        _record.createdAt = new Date(interval).toUTCString();
                        _record.updatedAt = new Date(interval).toUTCString();
                        _arr.push(_record)
                    }
                    //          console.log({length: _arr.length})
                    _insertionArray.push(_arr);

                    //       let count = 0
                    //       _insertionArray.forEach((element:any) => {
                    //   //        console.log({elementLen: element.length})
                    //           // element.forEach((_element:any) => {
                    //           // if(_element.length){
                    //           //     console.log({_elementLen: _element.length})    
                    //           //     count+=_element.length
                    //           // }
                    //           // else 
                    //               count+= element.length
                    //           //})

                    //       });
                    //       console.log(count)

                });

            });
            params.last_month_requests_by_app.forEach((app: any) => {
                let _iterations = Math.floor(app.request_count / 4);
                _intervals.previous_six_months_intervals[0].forEach((interval: any) => {
                    const _arr: any = []
                    //        console.log({_iterations})
                    for (let i = 0; i < _iterations; i++) {
                        const _record: any = new smartContractsTransactions();
                        _record.customerID = params.user.userID;
                        _record.appName = app.name;
                        _record.contractAddress = 'someAddress';
                        _record.eventName = 'someevent';
                        _record.createdAt = new Date(interval).toUTCString();
                        _record.updatedAt = new Date(interval).toUTCString();
                        _arr.push(_record)
                    }
                    //    console.log({length: _arr.length})
                    _insertionArray.push(_arr);

                    //       let count = 0
                    //       _insertionArray.forEach((element:any) => {
                    //   //        console.log({elementLen: element.length})
                    //           // element.forEach((_element:any) => {
                    //           // if(_element.length){
                    //           //     console.log({_elementLen: _element.length})    
                    //           //     count+=_element.length
                    //           // }
                    //           // else 
                    //               count+= element.length
                    //           //})

                    //       });
                    //       console.log(count)
                    //     _insertionArray.push(_arr);

                });

            });
            params.previous_five_month_requests.forEach((request_count: any, index: any) => {
                //            console.log("--------------------------")
                const _totalApps: any = params.current_month_cost_by_app.length;

                let _request_count = request_count // 300
                //                console.log({ _request_count }) // 300

                const _avgRequestsPerAppPerMonth = Math.floor(_request_count / _totalApps); // 50
                //                console.log({ _avgRequestsPerAppPerMonth }) // 50

                //let _iterations = Math.floor(_request_count / 4); // 12
                let _requestsForEachInterval = Math.floor(_request_count / 4) // 75
                //                console.log({ _requestsForEachInterval }) // 75
                let _iterations = Math.floor(_requestsForEachInterval / _totalApps) // 12
                //                console.log({ _iterations }) // 2
                //for(let iterator=1;iterator< _intervals.previous_six_months_intervals.length; iterator++) {

                //                console.log("starting operations on ", _intervals.previous_six_months_intervals[index + 1])
                _intervals.previous_six_months_intervals[index + 1].forEach((interval: any, index: any) => {
                    //                    console.log({interval, index})
                    const _arr: any = []
                    params.current_month_cost_by_app.forEach((app: any) => {
                        //_arr.length = 0
                        //                        console.log({active_app: app.name})
                        for (let i = 0; i < _iterations; i++) {
                            const _record: any = new smartContractsTransactions();
                            _record.customerID = params.user.userID;
                            _record.appName = app.name;
                            _record.contractAddress = 'someAddress';
                            _record.eventName = 'someevent';
                            _record.createdAt = new Date(interval).toUTCString();
                            _record.updatedAt = new Date(interval).toUTCString();
                            _arr.push(_record)
                            //                            console.log(`${app.name}-${interval}`)
                        }
                    });
                    _insertionArray.push(_arr);

                });
                //}

            });

            // const _arr:any = []
            // for(let i=0;i<50000;i++){
            //     const _paymentDetails: any = new smartContractsTransactions();
            //     _paymentDetails.customerID = params.user.userID;
            //     _paymentDetails.appName = 'app_one';
            //     _paymentDetails.contractAddress = 'someAddress';
            //     _paymentDetails.eventName = 'someevent';
            //     _paymentDetails.createdAt = new Date().toUTCString();
            //     _paymentDetails.updatedAt = new Date().toUTCString();
            //     _arr.push(_paymentDetails)
            // }

            // await smartContractsTransactions.insertMany(_arr);
            let count = 0
            for (let x of _insertionArray) {
                count += 1
                console.log({ Iteration: count })
                console.log(x.length)
                await smartContractsTransactions.insertMany(x);
            };
            return new response(200, count);

        } catch (error: any) {
            return new response(500, error.message);
        }
    };

    async getData(params: any) {
        try {
            return new response(200, {
                "active_app_count": 2,
                "current_month_cost_by_app": [
                    {
                        "name": "DChat",
                        "request_count": 19,
                        "amount": 2.85,
                        "status": "Active"
                    },
                    {
                        "name": "NFT Mania",
                        "request_count": 17,
                        "amount": 2.55,
                        "status": "Active"
                    }
                ],
                "current_month_request_count": 36,
                "current_month_billing_days": 24,
                "current_month_mtd_bill": 5.4,
                "current_month_forcast_bill": 6.75,
                "highest_cost_app": {
                    "app_name": "DChat",
                    "current_month_mtd_bill": 2.85,
                    "current_month_forcast_bill": 3.5625000000000004,
                    "last_month_bill": 1.8,
                    "trend": "+97%"
                },
                "last_six_month_cost": [
                    7.2,
                    14.4,
                    4.8,
                    14.4,
                    14.4,
                    14.4
                ]
            })

            // let _data: any = await smartContractsTransactions.find();
            // let _response: any = {
            //     active_app_count: 0,
            //     current_month_cost_by_app: [],
            //     current_month_request_count: 0,
            //     current_month_billing_days: 0,
            //     current_month_mtd_bill: 0,
            //     current_month_forcast_bill: 0,
            //     highest_cost_app: {
            //         app_name: "",
            //         current_month_mtd_bill: 0,
            //         current_month_forcast_bill: 0,
            //         last_month_bill: 0,
            //         trend: ""
            //     },
            //     last_six_month_request_count: [0, 0, 0, 0, 0, 0],
            //     last_six_month_cost: [0, 0, 0, 0, 0, 0]
            // }
            // let _sorted: any = {
            //     current: [],
            //     first: [],
            //     second: [],
            //     third: [],
            //     fourth: [],
            //     fifth: [],
            //     sixth: []
            // }

            // const date: any = new Date();
            // const dateWithCurrentFirstDay: any = this.getFirstDayOfMonth(
            //     date.getUTCFullYear(),
            //     date.getUTCMonth()
            // );
            // const _currentDate = date.getTime()
            // const _currentMonthLower = dateWithCurrentFirstDay.getTime()
            // const previousOneFirstDay: any = this.getFirstDayOfMonth(
            //     date.getUTCFullYear(),
            //     date.getUTCMonth() - 1
            // );
            // const previousOneFirstDate = previousOneFirstDay.getTime()

            // const previousTwoFirstDay: any = this.getFirstDayOfMonth(
            //     date.getUTCFullYear(),
            //     date.getUTCMonth() - 2
            // );
            // const previousTwoFirstDate = previousTwoFirstDay.getTime()

            // const previousThreeFirstDay: any = this.getFirstDayOfMonth(
            //     date.getUTCFullYear(),
            //     date.getUTCMonth() - 3
            // );
            // const previousThreeFirstDate = previousThreeFirstDay.getTime()

            // const previousFourFirstDay: any = this.getFirstDayOfMonth(
            //     date.getUTCFullYear(),
            //     date.getUTCMonth() - 4
            // );
            // const previousFourFirstDate = previousFourFirstDay.getTime()

            // const previousFiveFirstDay: any = this.getFirstDayOfMonth(
            //     date.getUTCFullYear(),
            //     date.getUTCMonth() - 5
            // );
            // const previousFiveFirstDate = previousFiveFirstDay.getTime()

            // const previousSixFirstDay: any = this.getFirstDayOfMonth(
            //     date.getUTCFullYear(),
            //     date.getUTCMonth() - 6
            // );
            // const previousSixFirstDate = previousSixFirstDay.getTime()

            // _data.forEach((record: any) => {
            //     let _recordTime = new Date(record.createdAt).getTime()
            //     if (_recordTime >= _currentMonthLower && _recordTime < _currentDate) {
            //         _response.current_month_request_count += 1
            //         let index = _sorted.current.findIndex((object: any) => object.name === record.appName);
            //         if (index !== -1) _sorted.current[index].request_count += 1
            //         else {
            //             record.request_count = 1
            //             _sorted.current.push({
            //                 name: record.appName,
            //                 request_count: 1
            //             })
            //         }
            //     }
            //     else if (_recordTime >= previousOneFirstDate && _recordTime < _currentMonthLower) {
            //         _response.last_six_month_request_count[0] += 1
            //         let index = _sorted.first.findIndex((object: any) => object.name === record.appName);
            //         if (index !== -1) _sorted.first[index].request_count += 1
            //         else {
            //             record.request_count = 1
            //             _sorted.first.push({
            //                 name: record.appName,
            //                 request_count: 1
            //             })
            //         }
            //     }
            //     else if (_recordTime >= previousTwoFirstDate && _recordTime < previousOneFirstDate) {
            //         _response.last_six_month_request_count[1] += 1
            //         let index = _sorted.second.findIndex((object: any) => object.name === record.appName);
            //         if (index !== -1) _sorted.second[index].request_count += 1
            //         else {
            //             record.request_count = 1
            //             _sorted.second.push({
            //                 name: record.appName,
            //                 request_count: 1
            //             })
            //         }
            //     }
            //     else if (_recordTime >= previousThreeFirstDate && _recordTime < previousTwoFirstDate) {
            //         _response.last_six_month_request_count[2] += 1
            //         let index = _sorted.third.findIndex((object: any) => object.name === record.appName);
            //         if (index !== -1) _sorted.third[index].request_count += 1
            //         else {
            //             record.request_count = 1
            //             _sorted.third.push({
            //                 name: record.appName,
            //                 request_count: 1
            //             })
            //         }
            //     }
            //     else if (_recordTime >= previousFourFirstDate && _recordTime < previousThreeFirstDate) {
            //         _response.last_six_month_request_count[3] += 1
            //         let index = _sorted.fourth.findIndex((object: any) => object.name === record.appName);
            //         if (index !== -1) _sorted.fourth[index].request_count += 1
            //         else {
            //             record.request_count = 1
            //             _sorted.fourth.push({
            //                 name: record.appName,
            //                 request_count: 1
            //             })
            //         }
            //     }
            //     else if (_recordTime >= previousFiveFirstDate && _recordTime < previousFourFirstDate) {
            //         _response.last_six_month_request_count[4] += 1
            //         let index = _sorted.fifth.findIndex((object: any) => object.name === record.appName);
            //         if (index !== -1) _sorted.fifth[index].request_count += 1
            //         else {
            //             record.request_count = 1
            //             _sorted.fifth.push({
            //                 name: record.appName,
            //                 request_count: 1
            //             })
            //         }
            //     }
            //     else if (_recordTime >= previousSixFirstDate && _recordTime < previousFiveFirstDate) {
            //         _response.last_six_month_request_count[5] += 1
            //         let index = _sorted.sixth.findIndex((object: any) => object.name === record.appName);
            //         if (index !== -1) _sorted.sixth[index].request_count += 1
            //         else {
            //             record.request_count = 1
            //             _sorted.sixth.push({
            //                 name: record.appName,
            //                 request_count: 1
            //             })
            //         }
            //     }
            // });
            // const _plans: any = enums.customerMembershipPlans
            // const _profile: any = await customer.findById(params.user.userID).select('_id email planID');
            // const plan: any = _plans.find((plan: any) => plan.id == _profile.planID)
            // let _unitCost = 0
            // if (plan.per_notification_cost % 1 === 0)
            //     _unitCost = plan.per_notification_cost
            // else _unitCost = 10
            // _response.current_month_mtd_bill = _response.current_month_request_count * _unitCost / 100;
            // _response.current_month_billing_days = date.getUTCDate();
            // _response.current_month_forcast_bill = _response.current_month_mtd_bill / _response.current_month_billing_days * 30;
            // _response.last_six_month_cost.forEach((element: any, index: any) => {
            //     _response.last_six_month_cost[index] = _response.last_six_month_request_count[index] * _unitCost / 100;
            // });
            
            // const _requests = _sorted.current.map((object: any) => {
            //     return object.request_count;
            // });
            // if(_requests.length > 0){
            //     const max = Math.max(..._requests);
            //     const index = _requests.indexOf(max)
            //     let highest_costing_app = _sorted.current[index];
            //     _response.highest_cost_app.app_name = highest_costing_app.name;
            //     _response.highest_cost_app.current_month_mtd_bill = highest_costing_app.request_count * _unitCost / 100;
            //     _response.highest_cost_app.current_month_forcast_bill = _response.highest_cost_app.current_month_mtd_bill / _response.current_month_billing_days * 30;
            //     if(_sorted.first.length > 0) {
            //         const _lastMonthBill = _sorted.first.find((item: any) => item.name = highest_costing_app.name)
            //         _response.highest_cost_app.last_month_bill = _lastMonthBill.request_count * _unitCost / 100;
            //         let per = (_response.highest_cost_app.current_month_forcast_bill / _response.highest_cost_app.last_month_bill * 100) - 100
            //         if (per < 0) _response.highest_cost_app.trend = `-${Math.floor(per)}%`
            //         else _response.highest_cost_app.trend = `+${Math.floor(per)}%`    
            //     }
                
            //     await Promise.all(_sorted.current.map(async (element: any) => {
            //         element.amount = element.request_count * _unitCost / 100;
            //         const _app: any = await app.findOne({
            //             customerID: params.user.userID,
            //             name: element.name
            //         });
            //         if (!_app) {
            //             element.status = 'Inactive';
            //         }
            //         if (_app.state === 3) {
            //             _response.active_app_count += 1;
            //             element.status = 'Active';
            //         }
            //         else {
            //             element.status = 'Inactive';
            //         }
            //         _response.current_month_cost_by_app.push(element)
    
            //     }));
    
            // }
            
            // delete _response.last_six_month_request_count
            // return new response(200, _response);

        } catch (error) {
            return new response(500, error);
        }

    }

    getFirstDayOfMonth(year: any, month: any) {
        return new Date(year, month, 2);
    }

    getIntervals() {

        function getInBetweenDates(upperBound: any, lowerBound: any, count: any) {
            const _dateArr: any = []
            let lowerDay: any = lowerBound.getUTCDate()
            let upperDay: any = upperBound.getUTCDate()
            // console.log({ lowerDay })
            // console.log({ upperDay })
            if (upperDay - lowerDay < count + 1) return []
            let number: any = Math.floor(upperDay / count)
            //    console.log({ number })
            for (let i = lowerDay + 1; i < upperDay + 1; i += number) {
                _dateArr.push(new Date(upperBound.getUTCFullYear(),
                    upperBound.getUTCMonth(), i
                ))
            }
            return _dateArr;
        }

        const date: any = new Date();
        // console.log({ date })
        // console.log(date.getUTCFullYear())
        // console.log(date.getUTCMonth())
        // console.log(date.getUTCDate())

        const dateWithCurrentFirstDay: any = this.getFirstDayOfMonth(
            date.getUTCFullYear(),
            date.getUTCMonth()
        );
        //console.log({ dateWithCurrentFirstDay });
        const inBetweenDates: any = getInBetweenDates(date, dateWithCurrentFirstDay, 5)
        //console.log({ inBetweenDates })
        //console.log("/")
        const _lastSixMonths = []
        let _month = []

        for (let i = 1; i <= 6; i++) {
            let _date = this.getFirstDayOfMonth(date.getUTCFullYear(), date.getUTCMonth() - i)
            //    console.log(_date)
            _month = []
            for (let d = 1; d <= 28; d += 8) {
                _month.push(new Date(_date.getUTCFullYear(), _date.getUTCMonth(), d + 1))
            }
            _lastSixMonths.push(_month)
        }
        const intervals = {
            current_date: date,
            current_month_first_day: dateWithCurrentFirstDay,
            current_month_intervals: inBetweenDates,
            previous_six_months_intervals: _lastSixMonths
        }

        return intervals;

    }
}

export default ContractTransactionDetails