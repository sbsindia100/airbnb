// Core Module
const path = require('path');

require('dotenv').config();

// External Module
const express = require('express');
const app = express();

//Local Module
const storeRouter = require("./routes/storeRouter")
const hostRouter = require("./routes/hostRouter")
const rootDir = require("./utils/pathUtil");
const errorsController = require("./controller/errors");
const { default: mongoose } = require('mongoose');


app.set('view engine', 'ejs');
app.set('views', 'views');

// app.use(express.urlencoded());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(rootDir, "public")))

app.use("/", storeRouter);
app.use("/host", hostRouter);

app.use(errorsController.get404);

 const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URI).then (() => {
  console.log("Connected to mongodb using mongoose");
  app.listen(PORT, () => {
  console.log(`Server running on address http://localhost:${PORT}`);
});
}).catch(err => {
  console.log("error while connecting mongodb using mongoose", err);
})