class AppError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status || 500;
    this.success = false;

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
