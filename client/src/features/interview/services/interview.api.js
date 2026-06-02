import axios from "axios";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;
axios.defaults.withCredentials = true;

/**
 * @description Generates an interview report based on the provided job description, self description, and resume file.
 * @param {Object} params - The parameters for generating the interview report.
 * @param {string} params.jobDescription - The job description for the interview.
 * @param {string} params.selfDescription - The self description for the interview.
 * @param {File} params.resumeFile - The resume file to be included in the interview report.
 * @return {Promise<Object>} The generated interview report data.
 */
export async function generateInterviewReport({
  jobDescription,
  selfDescription,
  resumeFile,
}) {
  const formData = new FormData();
  formData.append("jobDescription", jobDescription);
  formData.append("selfDescription", selfDescription);
  formData.append("resume", resumeFile);

  const response = await axios.post("/api/interview", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
}

/**
 * @description Retrieves an interview report by its ID.
 * @param {Object} params - The parameters for retrieving the interview report.
 * @param {string} params.interviewId - The ID of the interview report to retrieve.
 * @return {Promise<Object>} The interview report data corresponding to the provided ID.
 */

export async function getInterviewReportById({ interviewId }) {
  const response = await axios.get(`/api/interview/report/${interviewId}`);
  return response.data;
}

/**
 * @description Retrieves all interview reports associated with the current user.
 * @return {Promise<Array>} An array of interview report data for the current user.
 */

export async function getAllInterviewReports() {
  const response = await axios.get("/api/interview/");
  return response.data;
}

/**
 * @description Generates a PDF resume based on the provided interview report ID.
 * @param {Object} params - The parameters for generating the resume PDF.
 * @param {string} params.interviewReportId - The ID of the interview report to use for generating the resume.
 * @return {Promise<Blob>} The generated PDF blob.
 */

export async function generateResumePdf({ interviewReportId }) {
  const response = await axios.post(`/api/interview/resume/pdf/${interviewReportId}`,null,{
    responseType: "blob",
  });

  return response.data;
}