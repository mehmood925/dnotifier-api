import response from "../utility/response.js";
import axios from "axios";
import Stripe from 'stripe';
import customer from "../entity/customer.js";
import paymentDetails from "../entity/paymentDetails.js";
import { ObjectId } from 'mongodb';

const stripe = new Stripe('', {
    apiVersion: '2022-11-15',
});

class PaymentGateway {

    async addPaymentDetails(params: any) {
        try {
            console.log("============ ADDING PAYMENT DETAILS ============");
            const _existingPaymentDetails = await paymentDetails.findById(params.user.userID);
            if (_existingPaymentDetails) {
                return new response(635, 'Payment Details already Added');
            }
            console.log({ existingPaymentDetails: _existingPaymentDetails });
            const _profile: any = await customer.findById(params.user.userID).select('_id email username stripeCustomerId');
            console.log({ customerId: _profile.stripeCustomerId });
            console.log({ token: params.token });
            const _tokenId = params.token;
            const _card: any = await stripe.customers.createSource(_profile.stripeCustomerId, { source: _tokenId });
            console.log({ card: _card });
            let _insertPaymentDetails: any = new paymentDetails();
            _insertPaymentDetails._id = new ObjectId(params.user.userID);
            _insertPaymentDetails.cardToken = _card.id;
            _insertPaymentDetails.cardType = _card.brand;
            _insertPaymentDetails.country = _card.country;
            _insertPaymentDetails.customerID = _card.customer;
            _insertPaymentDetails.expMonth = _card.exp_month;
            _insertPaymentDetails.expYear = _card.exp_year;
            _insertPaymentDetails.fingerprint = _card.fingerprint;
            _insertPaymentDetails.funding = _card.funding;
            _insertPaymentDetails.lastFourDigits = _card.last4;
            _insertPaymentDetails.createdAt = new Date().toUTCString();
            _insertPaymentDetails.updatedAt = new Date().toUTCString();

            await _insertPaymentDetails.save();
            return new response(201, "");
        } catch (error: any) {
            console.log("ERROR OCCURED || CARD DECLINED at ", new Date(Date.now()))
            console.log(error)
            return new response(640, error.message ? error.message : 'Your Card Was Declined!');
        }

    }

    async deletePaymentDetails(params: any) {
        try {

            // check payment details
            const _paymentDetails = await paymentDetails.findById(params.user.userID);
            if (!_paymentDetails) {
                return new response(404, 'Data Not Found');
            }
            await paymentDetails.deleteOne({ _id: params.user.userID });

            return new response(200, '');
        } catch (error) {
            return new response(500, error);
        }

    }

    async getPaymentDetails(params: any) {
        try {

            const _paymentDetails = await paymentDetails.findById(params.user.userID).select('cardType funding lastFourDigits');
            if (!_paymentDetails) {
                return new response(637, 'You Do Not Have A Payment Method');
            }

            return new response(200, _paymentDetails);
        } catch (error) {
            return new response(500, error);
        }

    }
}

// const token: any = await stripe.tokens.create({
//     card: {
//         number: params.number,
//         exp_month: params.exp_month,
//         exp_year: params.exp_year,
//         cvc: params.cvc,
//     },
// });

// const _token: any = await stripe.tokens.create({
//     card: {
//         number: params.number,
//         exp_month: params.exp_month,
//         exp_year: params.exp_year,
//         cvc: params.cvc,
//     },
// });

// const paymentIntent = await stripe.paymentIntents.create({
//     amount: params.amount,
//     currency: params.currency,
//     customer: _profile.stripeCustomerId,
//     payment_method_types: ['card'],
// });

export default PaymentGateway