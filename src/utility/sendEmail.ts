import { randomUUID } from "crypto";
import nodemailer from 'nodemailer'
import env from 'dotenv'
import response from "./response.js";
import enums from '../constant/enum.js';
import fs from 'fs'
import path from 'path'
env.config();

class emailService {
    constructor() { }

    async sendEmail(params: any) {
        let transporter = nodemailer.createTransport({
            service: process.env.EMAIL_SERVICE,
            auth: {
                user: process.env.EMAIL,
                pass: process.env.EMAIL_PASSWORD,
            },
        });

        let mailOptions = {}
        if (params.html) {
            mailOptions = {
                to: params.email,
                subject: params.subject,
                html: params.body
            };
        }
        else {
            mailOptions = {
                to: params.email,
                subject: params.subject,
                text: params.body
            };
        }
        await transporter.sendMail(mailOptions);
        return new response(200, '');
    }

    async sendButtonEmail(params: any) {
        let _body: any = '';
        let transporter = nodemailer.createTransport({
            service: process.env.EMAIL_SERVICE,
            auth: {
                user: process.env.EMAIL,
                pass: process.env.EMAIL_PASSWORD,
            },
        });
        if (params.type === enums.emailType.EMAIL_VERIFICATION) {
            params.subject = enums.emailSubject.EMAIL_VERIFICATION
            _body = await this.formatEmailVerificationBody(params);
        }
        else if (params.type === enums.emailType.RESET_YOUR_PASSWORD) {
            params.subject = enums.emailSubject.RESET_YOUR_PASSWORD
            _body = await this.formatResetPasswordBody(params);
        }
        let mailOptions = {
            to: params.email,
            subject: params.subject,
            html: _body._responseData
        };

        await transporter.sendMail(mailOptions);
        return new response(200, '');
    }

    async sendNoButtonEmail(params: any) {
        let transporter = nodemailer.createTransport({
            service: process.env.EMAIL_SERVICE,
            auth: {
                user: process.env.EMAIL,
                pass: process.env.EMAIL_PASSWORD,
            },
        });
        let _body: any = '';
        let _subject: any = ''

        if (params.type === enums.emailType.EMAIL_VERIFIED) {
            _body = await this.formatEmailVerifiedBody(params);
            _subject = enums.emailSubject.EMAIL_VERIFIED;
        }
        else if (params.type === enums.emailType.PASSWORD_UPDATED) {
            _body = await this.formatPasswordUpdatedBody(params);
            _subject = enums.emailSubject.PASSWORD_UPDATED;
        } else if (params.type === enums.emailType.FEEDBACK) {
            _body = await this.formatFeedbackBody(params);
            _subject = enums.emailSubject.FEEDBACK;
        } else if (params.type === enums.emailType.PASSWORD_RESET) {
            _body = await this.formatPasswordWasResetBody(params);
            _subject = enums.emailSubject.PASSWORD_RESET;
        } else if (params.type === enums.emailType.UPDATE_MEMBERSHIP) {
            _body = await this.formatUpdateMembershipBody(params);
            _subject = enums.emailSubject.UPDATE_MEMBERSHIP;
        }
        else if (params.type === enums.emailType.ACCOUNT_TO_BE_LOCKED) {
            _body = await this.formatAccountWarningBody(params);
            _subject = enums.emailSubject.ACCOUNT_TO_BE_LOCKED;
        }
        else if (params.type === enums.emailType.ACCOUNT_LOCKED) {
            _body = await this.formatAccountLockedBody(params);
            _subject = enums.emailSubject.ACCOUNT_LOCKED;
        }

        let mailOptions = {
            to: params.email,
            subject: _subject,
            html: _body._responseData
        };
        await transporter.sendMail(mailOptions);
        return new response(200, '');
    }

 
    async formatEmailVerificationBody(params: any) {
        try {
            let data = fs.readFileSync(path.resolve() + '/src/view/emailTemplateWithButton.html', 'utf8');
            data = data.replace('###text###', enums.emailText.EMAIL_VERIFICATION)
            data = data.replace('###welcomeText###', enums.emailText.EMAIL_VERIFICATION_WELCOME)
            data = data.replace('###buttonText###', enums.emailText.EMAIL_VERIFICATION_BUTTON)
            data = data.replace('###url###', `${process.env.VERIFY_EMAIL_LINK}${params.data.token}`)
            return new response(200, data);

        } catch (error) {
            return new response(500, JSON.stringify(error));
        }

    }

    async formatResetPasswordBody(params: any) {
        try {
            let data = fs.readFileSync(path.resolve() + '/src/view/emailTemplateWithButton.html', 'utf8');
            data = data.replace('###text###', enums.emailText.RESET_YOUR_PASSWORD)
            data = data.replace('###welcomeText###', enums.emailText.RESET_YOUR_PASSWORD_WELCOME)
            data = data.replace('###buttonText###', enums.emailText.RESET_YOUR_PASSWORD_BUTTON)
            data = data.replace('###url###', `${process.env.RESER_PASSWORD_LINK}${params.data.token}`)
            return new response(200, data);

        } catch (error) {
            return new response(500, JSON.stringify(error));
        }

    }

    async formatEmailVerifiedBody(params: any) {
        try {
            let data = fs.readFileSync(path.resolve() + '/src/view/emailTemplateNoButton.html', 'utf8');
            data = data.replace('###text###', enums.emailText.EMAIL_VERIFIED)
            data = data.replace('###welcomeText###', enums.emailText.EMAIL_VERIFIED_WELCOME)
            return new response(200, data);

        } catch (error) {
            return new response(500, JSON.stringify(error));
        }

    }

    async formatPasswordUpdatedBody(params: any) {
        try {
            let data = fs.readFileSync(path.resolve() + '/src/view/emailTemplateNoButton.html', 'utf8');
            data = data.replace('###text###', enums.emailText.PASSWORD_UPDATED)
            data = data.replace('###welcomeText###', enums.emailText.PASSWORD_UPDATED_WELCOME)
            return new response(200, data);

        } catch (error) {
            return new response(500, JSON.stringify(error));
        }

    }

    async formatFeedbackBody(params: any) {
        try {
            let data = fs.readFileSync(path.resolve() + '/src/view/emailTemplateNoButton.html', 'utf8');
            data = data.replace('###text###', enums.emailText.FEEDBACK)
            data = data.replace('###welcomeText###', enums.emailText.FEEDBACK_WELCOME)
            return new response(200, data);

        } catch (error) {
            return new response(500, JSON.stringify(error));
        }

    }

    async formatPasswordWasResetBody(params: any) {
        try {
            let data = fs.readFileSync(path.resolve() + '/src/view/emailTemplateNoButton.html', 'utf8');
            data = data.replace('###text###', enums.emailText.PASSWORD_RESET)
            data = data.replace('###welcomeText###', enums.emailText.PASSWORD_RESET_WELCOME)
            return new response(200, data);

        } catch (error) {
            return new response(500, JSON.stringify(error));
        }

    }
    
    async formatUpdateMembershipBody(params: any) {
        try {
            let data = fs.readFileSync(path.resolve() + '/src/view/emailTemplateNoButton.html', 'utf8');
            data = data.replace('###text###', enums.emailText.UPDATE_MEMBERSHIP)
            data = data.replace('###welcomeText###', enums.emailText.UPDATE_MEMBERSHIP_WELCOME)
            return new response(200, data);

        } catch (error) {
            return new response(500, JSON.stringify(error));
        }

    }

    async formatAccountWarningBody(params: any) {
        try {
            let data = fs.readFileSync(path.resolve() + '/src/view/emailTemplateNoButton.html', 'utf8');
            data = data.replace('###text###', enums.emailText.ACCOUNT_TO_BE_LOCKED)
            data = data.replace('###welcomeText###', enums.emailText.ACCOUNT_TO_BE_LOCKED_WELCOME)
            return new response(200, data);

        } catch (error) {
            return new response(500, JSON.stringify(error));
        }

    }

    async formatAccountLockedBody(params: any) {
        try {
            let data = fs.readFileSync(path.resolve() + '/src/view/emailTemplateNoButton.html', 'utf8');
            data = data.replace('###text###', enums.emailText.ACCOUNT_LOCKED)
            data = data.replace('###welcomeText###', enums.emailText.ACCOUNT_LOCKED_WELCOME)
            return new response(200, data);

        } catch (error) {
            return new response(500, JSON.stringify(error));
        }

    }
}
export default emailService; 