import OpenAI from "openai";
import { logger } from "./logger";

if (!process.env.OPENAI_API_KEY) {
  logger.warn("OPENAI_API_KEY not set, AI features will be disabled");
}

const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    })
  : null;

// Visa Eligibility Checker
export interface EligibilityQuestion {
  id: string;
  question: string;
  type: "text" | "number" | "select" | "boolean";
  options?: string[];
}

export interface EligibilityResult {
  eligible: boolean;
  probability: number; // 0-100
  missingDocuments: string[];
  issues: string[];
  recommendations: string[];
  nextSteps: string[];
}

const ELIGIBILITY_QUESTIONS: EligibilityQuestion[] = [
  {
    id: "country",
    question: "Which country are you applying to?",
    type: "select",
    options: ["UK", "Germany", "USA", "Canada", "Australia", "Other"],
  },
  {
    id: "visaType",
    question: "What type of visa are you applying for?",
    type: "select",
    options: [
      "Skilled Worker",
      "Student",
      "Tourist",
      "Business",
      "Family",
      "Opportunity Card",
    ],
  },
  {
    id: "age",
    question: "What is your age?",
    type: "number",
  },
  {
    id: "education",
    question: "What is your highest level of education?",
    type: "select",
    options: [
      "High School",
      "Bachelor's Degree",
      "Master's Degree",
      "PhD",
      "Other",
    ],
  },
  {
    id: "workExperience",
    question: "How many years of work experience do you have?",
    type: "number",
  },
  {
    id: "languageProficiency",
    question: "Do you have language proficiency certificates?",
    type: "boolean",
  },
  {
    id: "jobOffer",
    question: "Do you have a job offer?",
    type: "boolean",
  },
  {
    id: "financialSupport",
    question: "Do you have sufficient financial support?",
    type: "boolean",
  },
];

export function getEligibilityQuestions(): EligibilityQuestion[] {
  return ELIGIBILITY_QUESTIONS;
}

export async function checkEligibility(
  answers: Record<string, any>
): Promise<EligibilityResult> {
  if (!openai) {
    // Fallback response if OpenAI is not configured
    return {
      eligible: true,
      probability: 75,
      missingDocuments: ["Passport", "Educational certificates"],
      issues: [],
      recommendations: [
        "Ensure all documents are translated and certified",
        "Prepare financial statements",
      ],
      nextSteps: [
        "Gather required documents",
        "Schedule consultation with lawyer",
      ],
    };
  }

  try {
    const prompt = `You are an immigration expert. Analyze the following visa application details and provide a comprehensive assessment:

Country: ${answers.country}
Visa Type: ${answers.visaType}
Age: ${answers.age}
Education: ${answers.education}
Work Experience: ${answers.workExperience} years
Language Proficiency: ${answers.languageProficiency ? "Yes" : "No"}
Job Offer: ${answers.jobOffer ? "Yes" : "No"}
Financial Support: ${answers.financialSupport ? "Yes" : "No"}

Provide a JSON response with:
1. eligible: boolean - whether the applicant is likely eligible
2. probability: number (0-100) - success probability percentage
3. missingDocuments: array of strings - documents that are missing or need to be obtained
4. issues: array of strings - potential issues or concerns
5. recommendations: array of strings - actionable recommendations
6. nextSteps: array of strings - immediate next steps

Return ONLY valid JSON, no additional text.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are an expert immigration consultant. Provide accurate, helpful assessments in JSON format only.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error("No response from AI");
    }

    const result = JSON.parse(content) as EligibilityResult;
    return result;
  } catch (error) {
    logger.error({ error, answers }, "Failed to check eligibility");
    throw new Error("Failed to analyze eligibility");
  }
}

// Document Analyzer
export interface DocumentAnalysis {
  documentType: string;
  extractedData: Record<string, any>;
  issues: string[];
  quality: "excellent" | "good" | "poor";
  suggestions: string[];
  missingFields: string[];
}

export async function analyzeDocument(
  documentUrl: string,
  documentType: string,
  ocrData?: Record<string, any>
): Promise<DocumentAnalysis> {
  if (!openai) {
    return {
      documentType,
      extractedData: ocrData || {},
      issues: [],
      quality: "good",
      suggestions: ["Ensure document is clear and readable"],
      missingFields: [],
    };
  }

  try {
    const prompt = `Analyze this ${documentType} document for a visa application.

OCR Extracted Data: ${JSON.stringify(ocrData || {})}

Provide a JSON response with:
1. documentType: string - confirmed document type
2. extractedData: object - key information extracted
3. issues: array of strings - problems found (blurry, missing info, inconsistencies, etc.)
4. quality: "excellent" | "good" | "poor" - overall document quality
5. suggestions: array of strings - how to improve the document
6. missingFields: array of strings - required fields that are missing

Return ONLY valid JSON.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a document verification expert. Analyze documents for visa applications and provide detailed feedback in JSON format only.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.5,
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error("No response from AI");
    }

    const result = JSON.parse(content) as DocumentAnalysis;
    return result;
  } catch (error) {
    logger.error({ error, documentType }, "Failed to analyze document");
    throw new Error("Failed to analyze document");
  }
}

// Interview Simulator
export interface InterviewQuestion {
  question: string;
  category: string;
  expectedAnswer: string;
}

export interface InterviewFeedback {
  score: number; // 0-100
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  overallAssessment: string;
}

export async function generateInterviewQuestions(
  visaType: string,
  country: string
): Promise<InterviewQuestion[]> {
  if (!openai) {
    return [
      {
        question: "Why do you want to visit this country?",
        category: "Purpose",
        expectedAnswer: "Clear purpose and intent",
      },
      {
        question: "What is your current occupation?",
        category: "Background",
        expectedAnswer: "Honest and detailed response",
      },
    ];
  }

  try {
    const prompt = `Generate 5-8 realistic visa interview questions for a ${visaType} visa to ${country}.

For each question, provide:
- question: the interview question
- category: the category (Purpose, Background, Financial, Ties, etc.)
- expectedAnswer: what a good answer should include

Return as JSON array.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are an immigration interview expert. Generate realistic visa interview questions in JSON format only.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.8,
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error("No response from AI");
    }

    const parsed = JSON.parse(content);
    return Array.isArray(parsed) ? parsed : parsed.questions || [];
  } catch (error) {
    logger.error({ error, visaType, country }, "Failed to generate interview questions");
    return [];
  }
}

export async function evaluateInterviewAnswer(
  question: string,
  answer: string
): Promise<InterviewFeedback> {
  if (!openai) {
    return {
      score: 75,
      strengths: ["Clear communication"],
      weaknesses: ["Could be more detailed"],
      suggestions: ["Provide specific examples"],
      overallAssessment: "Good answer, but could be improved",
    };
  }

  try {
    const prompt = `Evaluate this visa interview answer:

Question: ${question}
Answer: ${answer}

Provide JSON with:
1. score: number (0-100) - quality score
2. strengths: array of strings - what was good
3. weaknesses: array of strings - what needs improvement
4. suggestions: array of strings - how to improve
5. overallAssessment: string - brief overall feedback

Return ONLY valid JSON.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a visa interview evaluator. Provide constructive feedback in JSON format only.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.6,
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error("No response from AI");
    }

    const result = JSON.parse(content) as InterviewFeedback;
    return result;
  } catch (error) {
    logger.error({ error, question }, "Failed to evaluate interview answer");
    throw new Error("Failed to evaluate answer");
  }
}







