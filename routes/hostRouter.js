// External Module
const express = require('express');
const hostRouter = express.Router();

// Local Module
const hostController = require("../controller/hostController");

//Gneral convention is to use (form & not anchor tag) post if some state change is happening on the server (add, edit, delete)
//get if we are just fetching and showing data (read only). Here in edit-home we are fetching data to show in form, so get is fine.

hostRouter.get("/add-home", hostController.getAddHome);
hostRouter.post("/add-home", hostController.postAddHome);
hostRouter.get("/host-home-list", hostController.getHostHomes);
hostRouter.get("/edit-home/:homeId", hostController.getEditHome);
hostRouter.post("/edit-home", hostController.postEditHome);
hostRouter.post("/delete-home/:homeId", hostController.postDeleteHome);

module.exports = hostRouter;
