import express from "express"
import Web3 from "web3";
import * as fs from 'fs';

let router = express.Router();


async function listEvents(params:any) {

    // Get pending events that needs to be scraped. last 5 mins sync time.
    // push contractAddress, eventID to the queue

}

// Worker (1-n)
async function pullEventInfo(params:any) {

    // Pull msg from queue, (contractAddress, eventID)
    // Get contractABI, lastSyncedBlock from database/cache
    // Create Web3 request
    // Get event details from Web3
    // Use (publisher.ts) to send the notification to users
    // Update lastSyncTime, lastSyncedBlock for contractAddress, eventID
    // Update notification database
    // Update notification for user profile (for inbox notifications)
}







export default router;
