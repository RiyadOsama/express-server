const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.join(__dirname, "../../.env") });

const config = {
  PORT: process.env.PORT || 3000,
  HOST_NAME: process.env.HOST_NAME || "localhost",
  API_BASE_URI: process.env.API_BASE_URI || "/api/v1",
  MONGO_URI: process.env.MONGO_URI || "mongodb://localhost:27017/",
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRATION: process.env.JWT_EXPIRATION || "1d",
};

module.exports = config;
