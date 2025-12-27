const jwt = require("jsonwebtoken");
const AppError = require("../utils/AppError");
const config = require("../configs/env");

const authenticate = async (req, res, next) => {
  try {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return next(new AppError(401, "You are not logged in. Please log in to get access."));
    }

    req.user = jwt.verify(token, config.JWT_SECRET);
    next();
  } catch (error) {
    next(new AppError(401, "Invalid or expired token"));
  }
};

module.exports = authenticate;
