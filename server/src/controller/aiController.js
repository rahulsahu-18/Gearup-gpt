import axios from "axios";
import aiResponce from "../utils/aiResponce.js";
const checkingAtsScore = async (req, res) => {
  const { resumeText, jobDescription } = req.body;
  const prompt = `
  You are an ATS (Applicant Tracking System) expert.
  Compare the following resume with the job description.
  You must return only a valid JSON object with no extra text.
  The JSON should have:
  1. "ats_score" (number between 0 and 100)
  2. "suggestion" (a short explanation of strengths and weaknesses)
  
  Resume:
  ${JSON.stringify(resumeText)}
  
  Job Description:
  ${JSON.stringify(jobDescription)}
`;

  try {
    const response = await aiResponce(prompt);
    res.status(200).json({
      success: true,
      response: response.data.response,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong while checking ATS score",
      error: error.message,
    });
  }
};

const addSummary = async (req, res) => {
  const { data } = req.body;
  const prompt = `
  You are an ATS (Applicant Tracking System) expert.
  You will be given an object or array containing either education or work experience information of a job seeker.
  Read the data carefully and generate a short, ATS-friendly professional description based on it.
  You must return only a valid JSON object with one property:
  "description": "<short ATS friendly text>"
  
  No extra text or explanation outside the JSON is allowed.

  Data:
  ${JSON.stringify(data)}
`;

  try {
    const response = await aiResponce(prompt);
    res.status(200).json({
      success: true,
      response: response.data.response,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong while generateing description",
      error: error.message,
    });
  }
};

const optimizeResume = async (req, res) => {
  const { resumeText } = req.body;
  const prompt = `
  You are an ATS (Applicant Tracking System) optimization expert.
  You will receive a JSON object representing a resume. Your task is to optimize all "description" fields (like in education, experience, workExperience,
 certifications, personalInfo) according users education or workexperience if description is missing add your own, without changing the rest of the JSON structure. 
Return only the final JSON object with updated descriptions. Do not add any extra explanation, comments, or text. Keep all other fields unchanged.
No extra text or explanation outside the JSON is allowed.
here is the resume json :- ${JSON.stringify(resumeText)}
`;
let response;
  try {
     response = await aiResponce(prompt);

    const data = JSON.parse(response.data.response);

    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({
      success: false,
      data:response.data.response,
      message: "Something went wrong while optimize the resume",
      error: error.message,
    });
  }
};

export { checkingAtsScore, addSummary, optimizeResume };
