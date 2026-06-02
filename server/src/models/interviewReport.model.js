import mongoose from "mongoose";

/**
 * @description Interview Report Schema
 * @author [Your Name]
 * @date [Date]
 * @version 1.0
 * @license MIT
 * @see {@link https://mongoosejs.com/docs/guide.html|Mongoose Documentation}
 *
 * -job description schema : String
 * -resume text :String
 * -self description :String
 * -match score : Number
 *
 * ai generated interview report
 *
 * 1- technical questions : [{
 *   question: "",
 *   intention: "",
 *   answer: "",
 * }]
 * 2- behavioral questions : [[{
 *   question: "",
 *   intention: "",
 *   answer: "",
 * }]
 * 3- skill gap : [{
 *     skill: "",
 *     severity: "",
 *      type: String,
 *      enum: ['low', 'medium', 'high'],
 * }]
 * 4- preparation plan : [{
 *   day: Number,
 *   focus: String,
 *    tasks: [String],
 * }]
 */

const technicalQuestionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: [true, "Question is required"],
    },
    intention: {
      type: String,
      required: [true, "Intention is required"],
    },
    answer: {
      type: String,
      required: [true, "Answer is required"],
    },
  },
  {
    _id: false,
  },
);

const behavioralQuestionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: [true, "Question is required"],
    },
    intention: {
      type: String,
      required: [true, "Intention is required"],
    },
    answer: {
      type: String,
      required: [true, "Answer is required"],
    },
  },
  {
    _id: false,
  },
);

const skillGapSchema = new mongoose.Schema(
  {
    skill: {
      type: String,
      required: [true, "Skill is required"],
    },
    severity: {
      type: String,
      enum: ["low", "medium", "high"],
      required: [true, "Severity is required"],
    },
  },
  {
    _id: false,
  },
);

const preparationPlanSchema = new mongoose.Schema(
  {
    day: {
      type: Number,
      required: [true, "Day is required"],
    },
    focus: {
      type: String,
      required: [true, "Focus is required"],
    },
    tasks: [
      {
        type: String,
        required: [true, "Tasks are required"],
      },
    ],
  },
  {
    _id: false,
  },
);

const interviewReportSchema = new mongoose.Schema(
  {
    
    jobDescription: {
      type: String,
      required: [true, "Job description is required"],
    },
    resumeText: {
      type: String,
    },
    selfDescription: {
      type: String,
    },
    matchScore: {
      type: Number,
      min: 0,
      max: 100,
    },
    technicalQuestions: [technicalQuestionSchema],
    behavioralQuestions: [behavioralQuestionSchema],
    skillGaps: [skillGapSchema],
    preparationPlans: [preparationPlanSchema],
    user:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"User"
    },
    title: {
      type: String,
      required: [true, "Title is required"],
    },
  },
  { timestamps: true },
);

export const InterviewReport = mongoose.model(
  "InterviewReport",
  interviewReportSchema,
);
