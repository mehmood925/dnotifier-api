import { randomUUID } from 'crypto';
import inAppNotificationModel from '../model/inAppNotificationModel.js';
import response from '../utility/response.js';
import sendEmail from "../utility/sendEmail.js";
import env from 'dotenv'
import fs from 'fs'
import path from 'path'
import customer from "../entity/customer.js";
import customerInvoice from "../entity/customerInvoice.js";
env.config();

class inAppNotificationService {

    async sendInvoice(params: any) {
        try {
            const _profile: any = await customer.findById(params.customerID).select('_id email displayName');
            if (!_profile) {
                return new response(404, 'Record Not Found');
            }
            params.customerName = _profile.displayName
            params.customerEmail = _profile.email
            params.customerAddress = "N/A"
            let _body: any = await this.formatBody(params);
            if (_body._responseCode !== 200) {
                return new response(400, 'Bad Request');
            }
            const _sendemail = new sendEmail()
            await _sendemail.sendEmail({
                email: _body._responseData.email,
                subject: params.subject,
                body: _body._responseData.data,
                html: true
            })
            const _invoice = new customerInvoice();
            _invoice.customerID = _profile._id
            _invoice.customerEmail = _profile.email
            _invoice.customerName = _profile.displayName
            _invoice.invoiceAmount = _body._responseData.grandTotal
            _invoice.isPaid = false
            await _invoice.save()
            return new response(200, 'Success');
        } catch (error) {
            return new response(500, error);
        }

    }

    async sendRandomEmail(params: any) {
        try {
            const _sendemail = new sendEmail()
            await _sendemail.sendEmail({
                email: params.email,
                subject: params.subject,
                body: params.body
            })
            return new response(200, 'Success');
        } catch (error) {
            return new response(500, error);
        }

    }

    async formatBody(params: any) {
        try {
            let data = fs.readFileSync(path.resolve() + '/src/view/email.html', 'utf8');
            // let currentDate = new Date(Date.now());
            // let currentday = currentDate.getDate();
            // let currentMonth = currentDate.getMonth() + 1;
            // let currentYear = currentDate.getFullYear();
            // const currentDateString = `${currentday}-${currentMonth}-${currentYear}`
            // const due = currentDate.getTime() + (params.numberOfDueDays * 86400000)
            // const dueDate = new Date(due)
            // let dueday = dueDate.getDate();
            // let dueMonth = dueDate.getMonth() + 1;
            // let dueYear = dueDate.getFullYear();
            // const dueDateString = `${dueday}-${dueMonth}-${dueYear}`
            data = data.replace('###companyName###', params.companyName)
            data = data.replace('###companyAddress###', params.companyAddress)
            data = data.replace('###companyContact###', params.companyContact)
            data = data.replace('###companyEmail###', params.companyEmail)
            data = data.replace('###customerName###', params.customerName)
            data = data.replace('###customerAddress###', params.customerAddress)
            data = data.replace('###customerEmail###', params.customerEmail)
            data = data.replace('###accountNumber###', params.companyBankAccountNumer)
            data = data.replace('###accountTitle###', params.companyBankAccountTitle)
            data = data.replace('###paymentServiceName###', params.companyBankName)
            data = data.replace('###amount###', `$ ${params.invoiceAmount}.00`)
            data = data.replace('###subTotalAmount###', `$ ${params.invoiceAmount}.00`)
            data = data.replace('###taxPercentage###', `TAX ${params.invoiceTaxPercentage}%`)
            const taxPercentageAmount = (params.invoiceAmount * params.invoiceTaxPercentage) / 100
            data = data.replace('###taxPercentageAmount###', `$ ${taxPercentageAmount}.00`)
            const grandTotal = parseInt(params.invoiceAmount) + ((parseInt(params.invoiceAmount) * parseInt(params.invoiceTaxPercentage)) / 100)
            data = data.replace('###grandTotalAMount###', `$ ${grandTotal}.00`)
            data = data.replace('###additionalNotice###', params.invoiceAdditionalNotice)
            return new response(200, { data, email: params.customerEmail, grandTotal });

        } catch (error) {
            return new response(500, JSON.stringify(error));
        }

    }

}

export default inAppNotificationService