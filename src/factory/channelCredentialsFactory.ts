import discordCredentialsModel from "../model/discordCredentialsModel.js";
import telegramCredentialsModel from "../model/telegramCredentialsModel.js";
import twitterCredentialsModel from "../model/twitterCredentialsModel.js";
import response from "../utility/response.js";

class channelCredentialsFactory {
    static getChannel(type: string) {
        if (type.toLowerCase() == "telegram") {
            return new telegramCredentialsModel();
        }
        else if (type.toLowerCase() == "discord") {
            return new discordCredentialsModel();
        }
        else if (type.toLowerCase() == "twitter") {
            return new twitterCredentialsModel();
        } else {
            return 'invalid'
        }
    }
}

export default channelCredentialsFactory;