import express from "express"
import cookieParser from "cookie-parser"
import cors from "cors"


const app=express()

app.use(express.json())
app.use(express.urlencoded({ extended: true, limit: "100kb" }));
app.use(express.static("public"));
app.use(cookieParser());
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
}));

/**
 * routes initialization
 */
import authRouter from "./routes/auth.routes.js";
import interviewRouter from "./routes/interview.routes.js";



/**
 * routes declaration 
*/
app.use("/api/auth",authRouter);
app.use("/api/interview",interviewRouter);


export default app