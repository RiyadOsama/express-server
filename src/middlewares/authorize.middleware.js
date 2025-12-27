const AppError = require("../utils/AppError");

const map = new Map();

const authorize = (...roles) => {
  const key = roles.sort().toString();
  if (map.has(key)) return map.get(key);

  const newMiddleware = (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new AppError(403, "You do not have permission to perform this action"));
    }

    next();
  };

  map.set(roles.toString(), newMiddleware);
  return newMiddleware;
};

module.exports = authorize;
