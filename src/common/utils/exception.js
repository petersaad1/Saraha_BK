import ErrorResponse from "./respone/error.response.js";

export const conflictException = (message = "Conflict") => {
  const error = new Error(message);
  error.cause = { status: 409 };
  throw error;
};

export const notFoundException = (message = "Not Found") => {
  return new ErrorResponse(message, 404);
};

export const badRequestException = (message = "Bad Request") => {
  return new ErrorResponse(message, 400);
};

export const unauthorizedException = (message = "Unauthorized") => {
  return new ErrorResponse(message, 401);
};
