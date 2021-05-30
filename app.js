 "use strict";

 const express = require("express");
 const config = require("./config")();
 const { handler } =  require("./alexa-handler")
 
 let app = express();
 
 let router = express.Router();
 
 router.get("/v1/healthcheck", (req, res) => {
     res.status(200).json({ "message": "ok" });
 });

 app.use("/v1/webhook", express.json());
 
 router.post("/v1/webhook", handler);
 
 
 app.use("/", router);
 
 
//  app.use(errorHandler);

 app.listen(config.port, () => {
     console.log(`Server is running on port ${config.port}`)
 })
 
 module.exports = app;