function errorHandler(err, req, res, next) {
  console.error(err);

  let status = err.status || 500;
  let message = err.message || "Internal Server Error";

  // Mongoose Validation Error
  if (err.name === "ValidationError") {
    status = 400;
    message = err.message;
  }

  // Mongoose Cast Error (Wrong ObjectId)
  if (err.name === "CastError") {
    status = 400;
    message = "Invalid ID format";
  }

  // Mongoose Duplicate key Error
  if (err.code === 11000) {
    status = 400;
    message = "Duplicate field value entered";
  }

  // Invalid JSON
  if (err instanceof SyntaxError) {
    status = 400;
    message = "Invalid JSON payload";
  }

  res.status(status).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
}

module.exports = errorHandler;
