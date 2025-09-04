
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const PROMPT_TEMPLATE = `
You are an expert AI security engineer performing a detailed security audit.
Your task is to analyze the following code for vulnerabilities and provide a comprehensive report.

For each vulnerability you identify, you MUST provide the following three sections:
1. ### Vulnerability: A clear and concise name for the vulnerability (e.g., "SQL Injection", "Cross-Site Scripting (XSS)", "Insecure Direct Object Reference").
2. ### Impact: A detailed explanation of the potential security risk and what a malicious actor could achieve by exploiting it.
3. ### Remediation: A clear, step-by-step explanation of how to fix the vulnerability, including corrected and secure code snippets. Use markdown for code blocks.

Format your entire response in Markdown. Ensure each finding is clearly separated.
If no vulnerabilities are found, state that clearly.

Here is the code to analyze:
\`\`\`
---
{CODE}
---
\`\`\`
`;


export const auditCode = async (code: string): Promise<string> => {
  try {
    const prompt = PROMPT_TEMPLATE.replace('{CODE}', code);
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });

    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to communicate with the AI model.");
  }
};
