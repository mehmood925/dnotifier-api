import response from "../utility/response.js";
import axios from "axios";
import Twitter from 'twitter';

class PostChannels {

    async postDiscord(params: any) {
        try {
            const _creds = {
                username: params.username,
                content: params.text,
            };
            const _response = await axios({
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                data: JSON.stringify(_creds),
                url: params.id,
            });
            if (_response) {
                return new response(200, '');
            }
            else {
                return new response(400, '');
            }

        } catch (error) {
            return new response(500, error);
        }

    }

    async postTelegram(params: any) {
        try {
            const url = `https://api.telegram.org/bot${params.botToken}/sendMessage`;
            const _params = {
                chat_id: params.chatId,
                text: params.text
            };
            const response = await axios.post(url, _params);
            return response.data;
        } catch (error) {
            return new response(500, error);
        }

    }

    async postTwitter(params: any) {
        try {
            const client = new Twitter({
                consumer_key: params.consumerKey,
                consumer_secret: params.consumerSecret,
                access_token_key: params.accessToken,
                access_token_secret: params.accessTokenSecret
            });

            const _params = { status: params.text };

            try {
                const tweet = await client.post('statuses/update', _params);
                return tweet;
            } catch (error) {
                throw new Error(`Failed to post tweet: ${error}`);
            }
        } catch (error) {
            return new response(500, error);
        }

    }

    async postWhatsapp(params: any) {
        try {
              return new response(200, '')
        } catch (error) {
            return new response(500, JSON.stringify(error));
        }

    }

}

export default PostChannels