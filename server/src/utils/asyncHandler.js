
/**
 * @description A higher-order function that wraps async route handlers to catch and pass errors to the next middleware.
 * @param {Function} requestHandler - The async route handler function to wrap.
 * @returns {Function} The wrapped route handler function.
 */
const asyncHandler = (requestHandler) => {
  return (req, res, next) => {
    Promise.resolve(
      requestHandler(req, res, next).catch((error) => next(error)),
    );
  };
};

export default asyncHandler
