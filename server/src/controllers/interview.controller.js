import asyncHandler from "../utils/asyncHandler.js";
import apiResponse from "../utils/apiResponse.js";
import { generateInterviewReport ,generateResumeReport} from "../services/ai.service.js";
import { InterviewReport } from "../models/interviewReport.model.js";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";

const extractPdfTextLineByLine = async (buffer) => {
  const pdf = await pdfjsLib.getDocument({
    data: new Uint8Array(buffer),
  }).promise;

  let finalText = "";

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();

    const items = content.items
      .map((item) => ({
        text: item.str,
        x: item.transform[4],
        y: item.transform[5],
      }))
      .filter((item) => item.text.trim() !== "")
      .sort((a, b) => {
        if (Math.abs(b.y - a.y) > 5) {
          return b.y - a.y;
        }
        return a.x - b.x;
      });

    let currentY = null;
    let line = "";

    for (const item of items) {
      if (currentY === null || Math.abs(item.y - currentY) <= 5) {
        line += item.text + " ";
        currentY = item.y;
      } else {
        finalText += line.trim() + "\n";
        line = item.text + " ";
        currentY = item.y;
      }
    }

    if (line.trim()) {
      finalText += line.trim() + "\n";
    }

    finalText += "\n";
  }

  return finalText
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]+/g, " ")
    .trim();
};

/**
 * @name generateInterviewReport
 * @route POST /api/interview/
 * @description Generate interview report on the basis of user self description, resume PDF and job description
 * @access Private
 */
const generateInterviewReportController = asyncHandler(async (req, res) => {
  const resumeFile = req.file;

  if (!resumeFile) {
    return res
      .status(400)
      .json(new apiResponse(400, "Resume file is required"));
  }

  const { selfDescription, jobDescription } = req.body;

  if (!selfDescription || !jobDescription) {
    return res
      .status(400)
      .json(
        new apiResponse(
          400,
          "Self description and job description are required",
        ),
      );
  }

  const resumeContent = await extractPdfTextLineByLine(resumeFile.buffer);

  const interviewReportByAi = await generateInterviewReport({
    resume: resumeContent,
    selfDescription,
    jobDescription,
  });

  const interviewReport = await InterviewReport.create({
    user: req.user._id,
    resumeText: resumeContent,
    selfDescription,
    jobDescription,
    title:interviewReportByAi?.title || "Untitled Report",
    ...interviewReportByAi,
  });

  return res
    .status(201)
    .json(
      new apiResponse(
        201,
        "Interview Report Generated Successfully",
        interviewReport,
      ),
    );
});

/**
 * @name getInterviewReportById
 * @route GET /api/interview/report/:interviewId
 * @description Get interview report by interview ID
 * @access Private
 */
const getInterviewReportByIdController = asyncHandler(async (req, res) => {
  const { interviewId } = req.params;

  const interviewReport = await InterviewReport.findOne({
    _id: interviewId,
    user: req.user._id,
  });

  if (!interviewReport) {
    return res
      .status(404)
      .json(new apiResponse(404, "Interview Report Not Found"));
  }

  return res
    .status(200)
    .json(
      new apiResponse(
        200,
        "Interview Report Retrieved Successfully",
        interviewReport,
      ),
    );
});

/**
 * @name getAllInterviewReports
 * @route GET /api/interview/
 * @description Get all interview reports of logged in user
 * @access Private
 */
const getAllInterviewReportsController = asyncHandler(async (req, res) => {
  const interviewReports = await InterviewReport.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .select(
      "-resumeText -selfDescription -jobDescription -_v -technicalQuestions -behavioralQuestions -skillGap -preparationPlan",
    );

  return res
    .status(200)
    .json(
      new apiResponse(
        200,
        "Interview Reports Retrieved Successfully",
        interviewReports,
      ),
    );
});

/**
 * @name generateResumeReportController
 * @route POST /api/interview/resume/pdf/:interviewReportId
 * @description Generate resume report pdf on the basis of user self description, resume and job description
 * @access Private
 */

// const generateResumeReportController = asyncHandler(async (req, res) => {
//   const {interviewReportId} = req.params;
//   const interviewReport = await InterviewReport.findOne({
//     _id: interviewReportId,
//     user: req.user._id,
//   });

//   if (!interviewReport) {
//     return res
//       .status(404)
//       .json(new apiResponse(404, "Interview Report Not Found"));
//   }

//   const { resumeText, selfDescription, jobDescription } = interviewReport;
//   const resumeReportPdfBuffer = await generateResumeReport({
//     resume: resumeText,
//     selfDescription,
//     jobDescription,
//   });

//   res.set({
//     "Content-Type": "application/pdf",
//     "Content-Disposition": `attachment; filename=resume_report_${interviewReportId}.pdf`,
//   });

//   return res.status(200).send(resumeReportPdfBuffer);

// });


const generateResumeReportController = asyncHandler(async (req, res) => {
  const { interviewReportId } = req.params;

  const interviewReport = await InterviewReport.findOne({
    _id: interviewReportId,
    user: req.user._id,
  });

  if (!interviewReport) {
    return res
      .status(404)
      .json(new apiResponse(404, "Interview Report Not Found"));
  }

  const resumeReportPdfBuffer = await generateResumeReport({
    resume: interviewReport.resumeText,
    selfDescription: interviewReport.selfDescription,
    jobDescription: interviewReport.jobDescription,
    interviewReport,
  });

  res.set({
    "Content-Type": "application/pdf",
    "Content-Disposition": `attachment; filename=targeted_resume_${interviewReportId}.pdf`,
    "Content-Length": resumeReportPdfBuffer.length,
  });

  return res.status(200).end(resumeReportPdfBuffer);
});

export {
  generateInterviewReportController,
  getInterviewReportByIdController,
  getAllInterviewReportsController,
  generateResumeReportController
};
