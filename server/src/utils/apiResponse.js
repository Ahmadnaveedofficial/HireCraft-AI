
/**
 * @description This class represents a standardized structure for API responses, encapsulating the status code, message, data, and success status of the response. It is designed to provide a consistent format for all API responses across the application, making it easier for clients to handle and interpret the responses effectively.
 * @class apiResponse
 * @constructor
 * @param {number} statusCode - The HTTP status code of the response, indicating the success or failure of the API request.
 * @param {string} [message="Success"] - A descriptive message providing additional information about the response, which can be used for both successful and error responses.
 * @param {any} [data=null] - The data payload of the response, which can contain any relevant information or results from the API request. It is optional and can be null if there is no data to return.
 * @property {boolean} success - A boolean property that indicates whether the API request was successful (true for status codes less than 400) or not (false for status codes 400 and above).
 */

class apiResponse {
  constructor(statusCode, message = "Success", data = null) {
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;
    this.success = statusCode < 400;
  }
}

export default apiResponse;