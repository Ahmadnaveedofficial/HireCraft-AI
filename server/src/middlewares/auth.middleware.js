import apiError from "../utils/apiError.js";
import apiResponse from "../utils/apiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";
import { Blacklist } from "../models/blacklist.model.js";


/**
 * @private This middleware function is responsible for verifying the JSON Web Token (JWT) provided in the request. It checks for the presence of the token in the request headers or cookies, verifies its validity, and checks if it has been blacklisted. If the token is valid and not blacklisted, it retrieves the associated user from the database and attaches it to the request object for further processing. If any of these checks fail, it responds with an appropriate error message and status code.
 * @description This middleware function verifies the JWT provided in the request. It checks for the token in the request headers or cookies, verifies its validity, and checks if it has been blacklisted. If the token is valid and not blacklisted, it retrieves the associated user from the database and attaches it to the request object for further processing. If any of these checks fail, it responds with an appropriate error message and status code.
 * @param {Object} req - The Express request object containing information about the HTTP request.
 */


export const verifyJWT = asyncHandler(async (req, res, next) => {
  try {
    const token =
      req.cookies?.accessToken ||
      req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      return res.status(401).json(new apiResponse(401, "Unauthorized request"));
    }

    const isBlacklisted = await Blacklist.findOne({ token });
    if (isBlacklisted) {
      return res
        .status(401)
        .json(new apiResponse(401, "Token has been blacklisted"));
    }

    const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

    const user = await User.findById(decodedToken?._id).select(
      "-password -refreshToken",
    );

    if (!user) {
      return res.status(401).json(new apiResponse(401, "Invalid access token"));
    }

    req.user = user;
    next();
  } catch (error) {
    return res
      .status(401)
      .json(new apiResponse(401, error?.message || "invalid access token"));
  }
});
