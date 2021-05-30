 "use strict";

 const express = require("express");
 const config = require("./config")();
 const adapter =  require("./alexa-handler")
 
 let app = express();
 
 let router = express.Router();
 
 router.get("/v1/healthcheck", (req, res) => {
     res.status(200).json({ "message": "ok" });
 });

 //app.use("/v1/webhook", express.json());
 
 router.post("/v1/webhook", adapter.getRequestHandlers());
//  router.post("/v1/webhook", async (req, res) => {
//     let resilt = await handler(req, res);
//     console.log('ressdf', resilt);
//     res.send(res)
//  });
 
 app.use("/", router);
 
 
//  app.use(errorHandler);

 app.listen(config.port, () => {
     console.log(`Server is running on port ${config.port}`)
 })
 
 module.exports = app;