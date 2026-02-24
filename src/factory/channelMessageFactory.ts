import discordMessageModel from "../model/discordMessageModel.js";
import telegramMessageModel from "../model/telegramMessageModel.js";
import twitterMessageModel from "../model/twitterMessageModel.js";
import whatsAppMessageModel from "../model/whatsAppMessageModel.js";
import response from "../utility/response.js";

class channelMessageFactory {
    static getMessageMedium(type: string) {
        if (type.toLowerCase() == "telegram") {
            return new telegramMessageModel();
        }
        else if (type.toLowerCase() == "discord") {
            return new discordMessageModel();
        }
        else if (type.toLowerCase() == "twitter") {
            return new twitterMessageModel();
        }
        else if (type.toLowerCase() == "whatsapp") {
            return new whatsAppMessageModel();
        } else {
            return 'invalid'
        }
    }
}

export default channelMessageFactory;