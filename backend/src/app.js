const express = require("express");
const app = express();
require("../src/models/index");
const errorHandeler = require("./middleware/errorHandeler.middleware");
const router = require("../src/router/index");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

app.use(cors());
app.use(
  helmet({
    contentSecurityPolicy: false,
    xDownloadOptions: false,
  }),
);

app.use(morgan("dev"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(router);

app.use(errorHandeler);

module.exports = app;
