import apiResponse from "../utils/apiResponse.js";
import apiError from "../utils/apiError.js";
import asyncHandler from "../utils/asyncHandler.js";
import { User } from "../models/user.model.js";
import generateAccessAndRefreshToken from "../utils/generateTokens.js";
import { Blacklist } from "../models/blacklist.model.js";

/**
 * @name userRegister
 * @route Post /api/auth/register
 * @description Register a new user ,expecting username,email,password in the body of the request
 * @access Public
 */

const userRegister = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;

  if ([username, email, password].some((field) => field?.trim() === "")) {
    return res
      .status(400)
      .json(new apiResponse(400, "All Fields are requireds"));
  }

  const existingUser = await User.findOne({
    $or: [{ email }, { username }],
  });

  if (existingUser) {
    /*if existingUser.username===username*/
    if (existingUser.username === username) {
      return res
        .status(400)
        .json(new apiResponse(400, "User with this username already exists"));
    }
    /**else if existingUser.email===email */
    return res
      .status(400)
      .json(new apiResponse(400, "User with this email already exists"));
  }

  const newUser = await User.create({
    username,
    email,
    password,
  });

  const userCreated = await User.findById(newUser._id).select(
    "-password -refreshToken",
  );

  if (!userCreated) {
    return res
      .status(500)
      .json(new apiResponse(500, "Something went wrong while register user"));
  }

  const { accessToken, refreshToken } = await generateAccessAndRefreshToken(
    newUser._id,
  );

  const options = {
    httpOnly: true,
    secure: false,
    sameSite: "Lax",
  };

  return res
    .status(201)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(new apiResponse(200, "user Register Successfully", userCreated));
});

/**
 * @name UseLoginController
 * @description login a user ,expects email.password in the request body
 * @access Public
 */

const userLogin = asyncHandler(async (req, res) => {
  const { email, password, username } = req.body;

  if ([email, password].some((field) => field?.trim() === "")) {
    return res
      .status(400)
      .json(new apiResponse(400, "All Fields are requireds"));
  }

  const user = await User.findOne({
    $or: [{ email }, { username }],
  });
  if (!user) {
    return res.status(400).json(new apiResponse(400, "User does not exist"));
  }

  const checkPassword = await user.comparePassword(password);

  if (!checkPassword) {
    return res.status(400).json(new apiResponse(400, "Invalid password", null));
  }

  const { accessToken, refreshToken } = await generateAccessAndRefreshToken(
    user._id,
  );

  const options = {
    httpOnly: true,
    secure: false,
    sameSite: "Lax",
  };
  const userData = await User.findById(user._id).select(
    "-password -refreshToken",
  );
  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(new apiResponse(200, "User Login Successfully", userData));
});

/**
 * @name userLogout
 * @description Logout a user by blacklisting the access token and refresh token
 * @route Post /api/auth/logout
 * @access Public
 */

const userLogout = asyncHandler(async (req, res) => {
  const accessToken = req.cookies?.accessToken;
  const refreshToken = req.cookies?.refreshToken;

  if (!accessToken || !refreshToken) {
    return res.status(400).json(new apiResponse(400, "No tokens provided"));
  }

  // Save tokens in blacklist
  await Blacklist.create({
    token: accessToken,
  });

  await Blacklist.create({
    token: refreshToken,
  });

  const options = {
    httpOnly: true,
    secure: false,
    sameSite: "Lax",
  };

  return res
    .status(200)
    .clearCookie("accessToken", options)
    .clearCookie("refreshToken", options)
    .json(new apiResponse(200, "User logged out successfully"));
});

/**
 * @name getUserDetails
 * @description Get user details of the logged in user
 * @route Get /api/auth/get-User-Details
 * @access Private
 */

const getUserDetails = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select(
    "-password -refreshToken",
  );

  if (!user) {
    return res.status(404).json(new apiResponse(404, "User not found"));
  }
  return res
    .status(200)
    .json(new apiResponse(200, "User details fetched successfully", user));
});

export { userRegister, userLogin, userLogout, getUserDetails };
