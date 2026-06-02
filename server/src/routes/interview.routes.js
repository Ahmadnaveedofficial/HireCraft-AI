import {Router} from "express";
import {verifyJWT} from  "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";
import {generateInterviewReportController,getInterviewReportByIdController,getAllInterviewReportsController,generateResumeReportController} from "../controllers/interview.controller.js";


const interviewRouter=Router();


/**
* @route Post /api/interview
* @description generate interview report on the basis of user self description  ,resume pdf and job description 
* @access Private
 */

interviewRouter.post('/',verifyJWT,upload.single("resume"),generateInterviewReportController);

/**
 * @route Get /api/interview/report/:interviewId
 * @description Get interview report by interview ID
 * @access Private
 */

interviewRouter.get('/report/:interviewId',verifyJWT,getInterviewReportByIdController);


/**
 * @route GET /api/interview/
 * @description Get all interview reports of logged in user
 * @access Private
 */
interviewRouter.get('/',verifyJWT,getAllInterviewReportsController);    

/**
 * @route POST /api/interview/resume/pdf/:interviewReportId
 * @description Generate resume report pdf on the basis of user self description, resume and job description
 * @access Private
 */

interviewRouter.post('/resume/pdf/:interviewReportId',verifyJWT,generateResumeReportController);

export default interviewRouter;