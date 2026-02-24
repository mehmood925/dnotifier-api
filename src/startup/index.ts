import profile from "../route/app/profile.js";
import explorer from "../route/app/explorer.js";
import notification from "../route/app/subscriber.js";
import engine from "../route/app/engine.js";
import inAppNotification from "../route/app/inAppNotification.js";
import email from "../route/app/email.js";
import plans from "../route/app/plans.js";
import Channels from "../route/app/channels.js";
import Public from "../route/app/public.js";

import customer from "../route/admin/customer.js"
import dapp from "../route/admin/app.js"

import verifyToken from '../middleWare/auth.js'

import path from "path";

// const path = require('path');


const initializeRoutes = (app: any) => {
  const app_version = process.env.Version || "/api/v1";
  const portal_version = process.env.Version || "/portal/v1";


// Portal Endpoints
app.use(path.join(portal_version,"/customer"), customer);
app.use(path.join(portal_version,"/app"), dapp);
app.use(path.join(portal_version,"/message"), inAppNotification);


// App Endpoints
 app.use(path.join(app_version,"/profile"), profile);
 app.use(path.join(app_version,"/explorer"), explorer);
 app.use(path.join(app_version,"/notification"), notification);
 app.use(path.join(app_version,"/engine"), engine);
 app.use(path.join(app_version,"/email"), email);
 app.use(path.join(app_version,"/plans"), plans);
 app.use(path.join(app_version,"/channels"), Channels);
 app.use(path.join(app_version,"/public"), Public);
 


}
 export default function (app: any) {
   initializeRoutes(app)
  // handleCors(app);
};

