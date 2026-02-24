import express from "express"
import Web3 from "web3";
import * as fs from 'fs';

let router = express.Router();

// Subscribe a contract event in database
async function publishEvent(params:any) {
    // params[0] = contract address
    // params[1] = array of events


    // (use subscriber.ts)
    // Check the subscribers list, who has subscribed for this particular event on this smart contract.
    // Get Profile Preferences for each user profile
    // Send notifications accordingly (push, text, email)

}







export default router;
