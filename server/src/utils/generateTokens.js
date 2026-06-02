import apiError from "./apiError.js";
import { User } from "../models/user.model.js";


/**
 * @private this function is used to generate access and refresh tokens for a user based on their user ID. It retrieves the user from the database, generates the tokens using methods defined in the User model, saves the refresh token to the user's record in the database, and returns both tokens. If any error occurs during this process, it throws an apiError with an appropriate message.
 * @description This function generates access and refresh tokens for a user based on their user ID. It retrieves the user from the database, generates the tokens using methods defined in the User model, saves the refresh token to the user's record in the database, and returns both tokens. If any error occurs during this process, it throws an apiError with an appropriate message.
 * @param {string} userId - The ID of the user for whom the tokens are to be generated.
 * @returns {Promise<{ accessToken: string, refreshToken: string }>} An object containing the generated access token and refresh token.
 * @throws {apiError} Throws an apiError if the user is not found or if there is an error during token generation or database operations.
 */

const generateAccessAndRefreshToken = async (userId) => {
  try {
    const user = await User.findById(userId);
    if (!user) {
      throw new apiError(404, "user not found while generating the tokens");
    }
    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });
    return { accessToken, refreshToken };
  } catch (error) {
    throw new apiError(
      500,
      error.message ||
        "Something went Wrong while using the access and refresh token"
    );
  }
};

export default generateAccessAndRefreshToken;