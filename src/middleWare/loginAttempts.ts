import customer from "../entity/customer.js";
import loginAttempts from "../entity/loginAttempts.js";
import response from "../utility/response.js";
import bcrypt from 'bcryptjs'
import sendEmail from "../utility/sendEmail.js";
import enums from "../constant/enum.js"

const loginAttemptsMiddleware = async (params: any) => {
    const _profile: any = await customer.findOne({ email: params.email }).select('_id email username password isEmailVerified');
    if (!_profile) {
        return new response(604, 'Incorrect Email or Password');
    }
    const sendemail = new sendEmail()
    let attempts: any = await loginAttempts.findOne({ email: params.email });
    let currentTime = new Date(Date.now()).getTime()
    const lastFailedAttempt = new Date(attempts.lastFailedAttemptAt).getTime()
    const thirtyMin = 1000 * 60;
    const oneDay = 1000 * 60 * 60 * 24;
    if (!await bcrypt.compare(params.password, _profile.password)) {
        let _message = "Incorrect Email or Password"
        if (lastFailedAttempt + thirtyMin < currentTime) {
            await loginAttempts.updateOne({ email: params.email },
                {
                    failedAttempts: 1,
                    lastFailedAttemptAt: new Date().toUTCString(),
                    updatedAt: new Date().toUTCString()
                });
            return new response(604, _message);

        } else {
            if (!attempts.isLocked) {
                let _code = 604
                if (attempts.failedAttempts == 2) {
                    _code = 622;
                    _message = "Your Account Will Be Temporarily Blocked If You Enter Incorrect Password Again"
                    await sendemail.sendNoButtonEmail({
                        email: _profile.email,
                        type: enums.emailType.ACCOUNT_TO_BE_LOCKED
                    })
                }
                if (attempts.failedAttempts > 2) {
                    attempts.isLocked = true;
                    _code = 623;
                    _message = 'Your Account Has Been Temporarily Blocked'
                    await sendemail.sendNoButtonEmail({
                        email: _profile.email,
                        type: enums.emailType.ACCOUNT_LOCKED
                    })
                    
                }
                await loginAttempts.updateOne({ email: params.email },
                    {
                        failedAttempts: attempts.failedAttempts + 1,
                        isLocked: attempts.isLocked,
                        lastFailedAttemptAt: new Date().toUTCString(),
                        updatedAt: new Date().toUTCString()
                    });
                return new response(_code, _message);
            }
            else {
                _message = 'Your Account Is Not Accessable At The Moment'
                return new response(624, _message);
            }
        }

    }
    else {
        if (attempts.isLocked) {
            if (lastFailedAttempt + oneDay < currentTime) {
                await loginAttempts.updateOne({ email: params.email },
                    {
                        failedAttempts: 0,
                        isLocked: false,
                        updatedAt: new Date().toUTCString()
                    });
                return new response(200, { _profile })
            }
            else {
                return new response(624, 'Your Account Is Not Accessable At The Moment');
            }
        }
        else {
            await loginAttempts.updateOne({ email: params.email },
                {
                    failedAttempts: 0,
                    isLocked: false,
                    updatedAt: new Date().toUTCString()
                });
            return new response(200, { _profile })
        }
    }
}

export default loginAttemptsMiddleware;
