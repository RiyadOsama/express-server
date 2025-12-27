const express = require("express");
const errorHandler = require("./middlewares/errorHandler.middleware");
const rootRoutes = require("./modules/root.routers");
const config = require("./configs/env");

const app = express();

app.use(express.json());
app.use(config.API_BASE_URI, rootRoutes);
app.use(errorHandler);

module.exports = app;
