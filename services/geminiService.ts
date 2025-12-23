
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, ThreatLevel } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const ANALYSIS_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    isPhishing: { type: Type.BOOLEAN, description: "True if the content is likely phishing/malicious." },
    confidenceScore: { type: Type.NUMBER, description: "Probability percentage (0-100) of the detection being correct." },
    threatLevel: { type: Type.STRING, description: "Threat severity: Low, Medium, High, or Critical." },
    summary: { type: Type.STRING, description: "A concise technical summary of the findings." },
    indicators: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          type: { type: Type.STRING, description: "Category of threat indicator (e.g., Domain Spoofing, Urgency, Typo-squatting)." },
          description: { type: Type.STRING, description: "Explanation of why this is a threat." },
          severity: { type: Type.STRING, description: "Indicator severity: low, medium, high." }
        },
        required: ["type", "description", "severity"]
      }
    },
    recommendations: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of actionable security recommendations for the user."
    }
  },
  required: ["isPhishing", "confidenceScore", "threatLevel", "summary", "indicators", "recommendations"]
};

export async function analyzePhishingContent(type: 'url' | 'email', content: string): Promise<AnalysisResult> {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `
    You are a Senior Cyber Security Analyst specializing in Phishing and Social Engineering detection.
    Analyze the provided ${type} content and determine if it is malicious.
    Look for:
    1. ${type === 'url' ? 'Typo-squatting, malicious TLDs, suspicious subdomains, or redirection patterns.' : 'Sense of urgency, suspicious senders, poor grammar combined with sensitive requests, and suspicious links.'}
    2. Hidden social engineering tactics.
    3. Technical discrepancies.
    Respond strictly in JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: `Analyze this ${type}: ${content}`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: ANALYSIS_SCHEMA
      }
    });

    const result = JSON.parse(response.text || '{}');
    return result as AnalysisResult;
  } catch (error) {
    console.error("Analysis failed:", error);
    throw new Error("Failed to analyze content. Please try again later.");
  }
}
