import {
  generateInterviewReport,
  getInterviewReportById,
  getAllInterviewReports,
  generateResumePdf,
} from "../services/interview.api.js";
import { useContext,useEffect } from "react";
import { InterviewContext } from "../interview.context.jsx";

export const useInterview = () => {
  const context = useContext(InterviewContext);

  if (!context) {
    throw new Error("useInterview must be used within an InterviewProvider");
  }

  const { loading, setLoading, report, setReport, reports, setReports } =
    context;

  const generateReport = async ({
    jobDescription,
    selfDescription,
    resumeFile,
  }) => {
    
    setLoading(true);
    try {
    const  response = await generateInterviewReport({
        jobDescription,
        selfDescription,
        resumeFile,
      });
      setReport(response.data);
       return response.data;
    } catch (error) {
      console.error("Failed to generate interview report:", error);
    } finally {
      setLoading(false);
    }
   
  };

  const fetchReportById = async (interviewId) => {
    setLoading(true);
   
    try {
    const  response = await getInterviewReportById({interviewId});
      setReport(response.data);
        return response.data;
    } catch (error) {
      console.error("Failed to fetch interview report:", error);
       setReport(null)
    } finally {
      setLoading(false);
    }
  
  };

  const fetchAllReports = async () => {
    setLoading(true);
    try {
      const response = await getAllInterviewReports();
      setReports(response.data);
      return response.data;
    } catch (error) {
      console.error("Failed to fetch interview reports:", error);
    } finally {
      setLoading(false);
    }
    
  };

const downloadResumePdf = async (interviewReportId) => {
  setLoading(true);
  try {
    const response = await generateResumePdf({ interviewReportId });
    const url = window.URL.createObjectURL(new Blob([response]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `resume_${interviewReportId}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  }catch (error) {
    console.error("Failed to generate resume PDF:", error);
  } finally {
    setLoading(false);
  }
}

   useEffect(() => {
    fetchAllReports();
  }, []);

  return {
    loading,
    report,
    reports,
    generateReport,
    fetchReportById,
    fetchAllReports,
    downloadResumePdf
  };
};