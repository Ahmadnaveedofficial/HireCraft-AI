/**
 * @description: This file defines a custom error class called `apiError` that extends the built-in `Error` class in JavaScript. The `apiError` class is designed to represent errors that occur in an API context, providing additional properties such as `statusCode`, `data`, `message`, `success`, and `errors` to help with error handling and debugging in API responses.
 * The constructor of the `apiError` class takes several parameters:
 * - `statusCode`: The HTTP status code associated with the error (e.g., 400 for Bad Request, 500 for Internal Server Error).
 * - `message`: A descriptive message explaining the error (default is "Something went wrong").
 * - `errors`: An array to hold any additional error details (default is an empty array).
 * - `stack`: An optional parameter to provide a custom stack trace for the error (default is an empty string). If not provided, the stack trace will be automatically captured.
 * The `apiError` class can be used throughout the API to create consistent error responses, making it easier for clients to understand and handle errors effectively. 
 */

class apiError extends Error {
  constructor(
    statusCode,
    message = "Something went wrong",
    errors = [],
    stack = ""
  ) {
    super(message);
    this.statusCode = statusCode;
    this.data = null;
    this.message = message;
    this.success = false;
    this.errors = errors;

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export default apiError;