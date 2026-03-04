export default class ErrorResponse {
  constructor(message = "Something went wrong", statusCode = 500) {
    this.success = false;
    this.message = message;
    this.statusCode = statusCode;
  }

  send(res) {
    return res.status(this.statusCode).json({
      success: this.success,
      message: this.message,
    });
  }
}