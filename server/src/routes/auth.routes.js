import { Router } from "express";
import {userRegister,userLogin,userLogout,getUserDetails} from "../controllers/auth.controller.js"
import { verifyJWT } from "../middlewares/auth.middleware.js";

const authRouter=Router();

/**
 * @route Post /api/auth/register
 * @description Register a new user
 * @access Public
 */

authRouter.post("/register",userRegister);

/**
 * @route Post /api/auth/login
 * @description Login a user
 * @access Public
 */

authRouter.post("/login",userLogin);

/**
 * @route Post /api/auth/logout
 * @description Logout a user
 * @access Private
 */
authRouter.post("/logout", verifyJWT, userLogout);


/**
 * @route Get /api/auth/userDetails
 * @description Get user details of the logged in user
 * @access Private
 */

authRouter.get("/get-User-Details",verifyJWT,getUserDetails);

export default authRouter;

