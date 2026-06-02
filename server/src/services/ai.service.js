// import { GoogleGenAI } from "@google/genai";
// import { z } from "zod";
// import { zodToJsonSchema } from "zod-to-json-schema";

// const ai = new GoogleGenAI({
//   apiKey: process.env.GOOGLE_API_KEY,
// });

// // export async function invokeGeminiAI(){
// //     const response=await ai.models.generateContent({
// //         model:"gemini-2.5-flash",
// //         contents:"hello gemini! Explain what is Interview?"
// //     });

// //     console.log(response.text)
// // }

// const interviewReportSchema = z.object({
//   matchScore: z
//     .number()
//     .describe(
//       "The match score between the candidate and the job description, represented as a percentage value between 0 and 100",
//     ),
//   technicalQuestions: z
//     .array(
//       z.object({
//         question: z
//           .string()
//           .describe("The technical question can be asked in the interview"),
//         intention: z
//           .string()
//           .describe("The intention of interviewer behind asking this question"),
//         answer: z
//           .string()
//           .describe(
//             "How to answer this question, what points to cover,what approach to take etc.",
//           ),
//       }),
//     )
//     .describe(
//       "Technical questions that can be asked in the interview, along with the intention behind asking those questions and how to answer them.",
//     ),
//   behavioralQuestions: z
//     .array(
//       z.object({
//         question: z
//           .string()
//           .describe("The behavioral question can be asked in the interview"),
//         intention: z
//           .string()
//           .describe("The intention of interviewer behind asking this question"),
//         answer: z
//           .string()
//           .describe(
//             "How to answer this question, what points to cover,what approach to take etc.",
//           ),
//       }),
//     )
//     .describe(
//       "Behavioral questions that can be asked in the interview, along with the intention behind asking those questions and how to answer them.",
//     ),
//   skillGaps: z
//     .array(
//       z.object({
//         skill: z
//           .string()
//           .describe(
//             "The skill that the candidate is lacking and needs improvement",
//           ),
//         severity: z
//           .enum(["low", "medium", "high"])
//           .describe(
//             "The severity of the skill gap, whether it is low, medium, or high how important it is to address this skill gap for the candidate to be successful in the interview",
//           ),
//       }),
//     )
//     .describe(
//       "List of skill gaps identified for the candidate based on the analysis of the resume, self-description, and job description, along with the severity of each skill gap to help the candidate prioritize their preparation efforts.",
//     ),
//   preparationPlans: z
//     .array(
//       z.object({
//         day: z
//           .number()
//           .describe("The day number in the preparation plan, starting from 1"),
//         focus: z
//           .string()
//           .describe(
//             "The main focus or topic for that day of preparation plan, e.g., 'Data Structures and Algorithms', 'System Design', 'Behavioral Questions', etc.",
//           ),
//         tasks: z
//           .array(z.string())
//           .describe(
//             "The specific tasks or activities to be completed on that day for preparation",
//           ),
//       }),
//     )
//     .describe(
//       "The preparation plan for the candidate to follow in the days-wise leading up to the interview, with each day having a specific focus and a list of tasks to complete to help the candidate effectively prepare for the interview.",
//     ),
// });

// export async function generateInterviewReport({
//   resume,
//   selfDescription,
//   jobDescription,
// }) {
//   const prompt = `
//     Generate a interview report for a candidate based with the following details:
//     Resume: ${resume}
//     Self Description: ${selfDescription}
//     Job Description: ${jobDescription}
//     `;

//   const response = await ai.models.generateContent({
//     model: "gemini-2.5-flash",
//     contents: prompt,
//     config: {
//       responseMimeType: "application/json",
//       responseSchema: zodToJsonSchema(interviewReportSchema),
//     },
//   });

//   console.log(JSON.parse(response.text));
//   return JSON.parse(response.text);
// }

// import { GoogleGenAI } from "@google/genai";
// import { z } from "zod";
// import { zodToJsonSchema } from "zod-to-json-schema";

// const ai = new GoogleGenAI({
//   apiKey: process.env.GOOGLE_API_KEY,
// });

// const questionSchema = z.object({
//   question: z.string(),
//   intention: z.string(),
//   answer: z.string(),
// });

// const interviewReportSchema = z.object({
//   matchScore: z.number().min(0).max(100),

//   technicalQuestions: z.array(questionSchema),

//   behavioralQuestions: z.array(questionSchema),

//   skillGaps: z.array(
//     z.object({
//       skill: z.string(),
//       severity: z.enum(["low", "medium", "high"]),
//     }),
//   ),

//   preparationPlans: z.array(
//     z.object({
//       day: z.number(),
//       focus: z.string(),
//       tasks: z.array(z.string()),
//     }),
//   ),
// });

// export async function generateInterviewReport({
//   resume,
//   selfDescription,
//   jobDescription,
// }) {
//   const prompt = `
// Generate an interview preparation report.

// Return ONLY valid JSON.
// Do not return markdown.
// Do not return extra text.
// Do not add any fields outside the schema.

// Required JSON keys:
// - matchScore
// - technicalQuestions
// - behavioralQuestions
// - skillGaps
// - preparationPlans

// Generate the maximum possible content for each key based on the provided resume, self-description, and job description.
// Each technicalQuestions item MUST be an object with:
// question, intention, answer.

// Each behavioralQuestions item MUST be an object with:
// question, intention, answer.

// Each skillGaps item MUST be an object with:
// skill, severity.

// Each preparationPlans item MUST be an object with:
// day, focus, tasks.

// Resume:
// ${resume}

// Self Description:
// ${selfDescription}

// Job Description:
// ${jobDescription}
// `;

//   const jsonSchema = zodToJsonSchema(interviewReportSchema,{
//   $refStrategy: "none",
// });

//   const response = await ai.models.generateContent({
//     model: "gemini-2.5-flash",
//     contents: prompt,
//     config: {
//       responseMimeType: "application/json",
//       responseSchema: jsonSchema,
//     },
//   });

//   const parsedData = JSON.parse(response.text);

//   // const validatedData = interviewReportSchema.parse(parsedData);

//   console.dir(validatedData, { depth: null, colors: true });

//   return validatedData;
// }

import { GoogleGenAI, Type } from "@google/genai";
import { z } from "zod";
import { zodToJsonSchema } from "zod-to-json-schema";
import puppeteer from "puppeteer";

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

const questionSchema = z.object({
  question: z.string(),
  intention: z.string(),
  answer: z.string(),
});

const interviewReportSchema = z.object({
  title: z.string(),
  matchScore: z.number().min(0).max(100),
  technicalQuestions: z.array(questionSchema),
  behavioralQuestions: z.array(questionSchema),
  skillGaps: z.array(
    z.object({
      skill: z.string(),
      severity: z.enum(["low", "medium", "high"]),
    }),
  ),
  preparationPlans: z.array(
    z.object({
      day: z.number(),
      focus: z.string(),
      tasks: z.array(z.string()),
    }),
  ),
});

const geminiResponseSchema = {
  type: Type.OBJECT,
  properties: {
    matchScore: {
      type: Type.NUMBER,
    },
    technicalQuestions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          intention: { type: Type.STRING },
          answer: { type: Type.STRING },
        },
        required: ["question", "intention", "answer"],
      },
    },
    behavioralQuestions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          intention: { type: Type.STRING },
          answer: { type: Type.STRING },
        },
        required: ["question", "intention", "answer"],
      },
    },
    skillGaps: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          skill: { type: Type.STRING },
          severity: {
            type: Type.STRING,
            enum: ["low", "medium", "high"],
          },
        },
        required: ["skill", "severity"],
      },
    },
    preparationPlans: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.NUMBER },
          focus: { type: Type.STRING },
          tasks: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        required: ["day", "focus", "tasks"],
      },
    },
    title: {
      type: Type.STRING,
    },
  },
  required: [
    "title",
    "matchScore",
    "technicalQuestions",
    "behavioralQuestions",
    "skillGaps",
    "preparationPlans",
  ],
};

export async function generateInterviewReport({
  resume,
  selfDescription,
  jobDescription,
}) {
  const prompt = `
Generate an interview preparation report.

Return ONLY valid JSON.
Do not return markdown.
Do not return extra text.
Do not add any fields outside the schema.

Important:
title is required and must be a short report title.
technicalQuestions must be array of objects.
behavioralQuestions must be array of objects.
skillGaps must be array of objects.
preparationPlans must be array of objects.

Resume:
${resume}

Self Description:
${selfDescription}

Job Description:
${jobDescription}
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: geminiResponseSchema,
    },
  });

  const parsedData = JSON.parse(response.text);

  // console.log("RAW DATA:");
  // console.dir(parsedData, { depth: null, colors: true });

  const validatedData = interviewReportSchema.parse(parsedData);

  return validatedData;
}

export async function generatePdfForHtml(htmlContent) {
  const browser = await puppeteer.launch({
    headless: true,
  });

  const page = await browser.newPage();

  await page.setContent(htmlContent, {
    waitUntil: "networkidle0",
  });

  const pdfBuffer = await page.pdf({
    format: "A4",
    printBackground: true,
    margin: {
      top: "14mm",
      right: "12mm",
      bottom: "14mm",
      left: "12mm",
    },
  });

  await browser.close();

  return pdfBuffer;
}

export async function generateResumeReport({
  resume,
  selfDescription,
  jobDescription,
  interviewReport,
}) {
  const resumePdfSchema = z.object({
    html: z.string(),
  });

  const prompt = `
You are an expert ATS resume writer, recruiter, and hiring manager.

Your task is to generate a professional job-targeted resume for the candidate.

This resume must be optimized for the target job description provided by the user.

The target role can be frontend developer, backend developer, full stack developer, DevOps engineer, mobile developer, data analyst, QA engineer, UI/UX designer, or any other role.
You must detect the target role, required skills, tools, responsibilities, and keywords from the Job Description.

Use these inputs:
1. Candidate original resume
2. Candidate self description
3. Target job description
4. Existing interview preparation report

Main goal:
Create a resume that increases the candidate's chances of getting shortlisted for this specific job.

Strict rules:
- Do NOT copy the original resume exactly.
- Do NOT create a generic resume.
- Do NOT invent fake experience, fake companies, fake education, fake certifications, fake job titles, or fake achievements.
- Do NOT exaggerate skills that are not present in the resume, self description, or interview report.
- If the candidate lacks some required skills, highlight related projects, transferable skills, learning ability, and relevant exposure honestly.
- Use ATS-friendly keywords from the job description naturally.
- Rewrite weak wording into strong professional resume language.
- Prioritize the most relevant skills, projects, certifications, and achievements for the target job.
- Remove or reduce unrelated content.
- The final resume should look customized for the exact job description.
- Do not include the full job description inside the resume.
- Do not include interview questions in the resume.
- Do not mention match score directly in the resume.
- Do not mention skill gaps negatively.
- Use the interview report only to understand alignment, strengths, and focus areas.

Resume content:
${resume}

Self Description:
${selfDescription}

Target Job Description:
${jobDescription}

Interview Preparation Report:
${JSON.stringify(interviewReport, null, 2)}

Output requirements:
Return ONLY valid JSON.
Return only one key: "html".

HTML requirements:
- Generate complete HTML document.
- Include CSS inside <style>.
- Use clean, simple, professional ATS-friendly design.
- Avoid images, icons, emojis, gradients, complex tables, and heavy styling.
- Use readable font.
- Keep it suitable for Puppeteer PDF generation.
- Keep resume concise, ideally one page.
- Use strong section headings.
- Use bullet points.
- Use role-relevant keywords naturally.
- Make spacing PDF-friendly.

Resume sections:
1. Header with candidate name, target role title, location, email, phone, portfolio/GitHub/LinkedIn if available
2. Professional Summary targeted to the job
3. Core Skills / Technical Skills relevant to the job
4. Relevant Projects or Experience
5. Education
6. Certifications
7. Additional Relevant Strengths, only if useful

Return JSON exactly like this:
{
  "html": "<!DOCTYPE html>..."
}
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: zodToJsonSchema(resumePdfSchema, {
        $refStrategy: "none",
      }),
    },
  });

  const parsedData = JSON.parse(response.text);
  const validatedData = resumePdfSchema.parse(parsedData);

  const pdfBuffer = await generatePdfForHtml(validatedData.html);

  return pdfBuffer;
}