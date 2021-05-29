 "use strict";

 const express = require("express");
 const config = require("./config")();
 const Alexa =  require("./alexa-handler")
 
 let app = express();
 
 let router = express.Router();
 
 router.get("v1/healthcheck", (req, res) => {
     res.status(200).json({ "message": "ok" });
 });
 
 router.post("v1/webhook", Alexa);
 
 app.use("/", router);
 
 app.use(errorHandler);

 app.listen(config.port, () => {
     console.log(`Server is running on port ${config.port}`)
 })
 
 module.exports = app;