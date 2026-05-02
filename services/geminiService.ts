
import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateUrbanGenReport = async (
  prompt: string,
  onStream: (text: string) => void
): Promise<void> => {
  if (!apiKey) {
    onStream("Error: API Key is missing. Please configure process.env.API_KEY.");
    return;
  }

  try {
    const modelId = 'gemini-3-flash-preview'; 
    const systemInstruction = `You are UrbanGen AI, an advanced project management assistant for the Amadiba Smart City project. 
    Your goal is to generate professional, executive-grade project documentation, summaries, and risk assessments based on the provided data.
    Be concise, professional, and use enterprise terminology (e.g., 'mitigation strategies', 'capital allocation', 'stakeholder alignment').
    Format your response in clean Markdown.`;

    const response = await ai.models.generateContentStream({
      model: modelId,
      contents: [
        {
          role: 'user',
          parts: [{ text: prompt }]
        }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    for await (const chunk of response) {
      if (chunk.text) {
        onStream(chunk.text);
      }
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    onStream(`\n\n**Error generating report:** ${error instanceof Error ? error.message : String(error)}`);
  }
};

export const generateProjectSuggestions = async (existingProjectsContext: string): Promise<any[]> => {
  if (!apiKey) {
    console.error("API Key missing");
    return [];
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a Strategic Planner for the Amadiba Smart City.
      Current Projects Context: ${existingProjectsContext}.
      
      Suggest 3 NEW, high-value projects (Tactical or Operational) that would benefit the region.
      Focus on gaps in: Infrastructure (e.g., Water, Waste), Community (e.g., Health, Youth), or Technology (e.g., Smart Grid).
      Ensure they are realistic for a rural, biodiversity-sensitive area.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Professional project name" },
              description: { type: Type.STRING, description: "Short clear scope description" },
              category: { type: Type.STRING, enum: ['Infrastructure', 'Community', 'Environment', 'Governance', 'Technology'] },
              type: { type: Type.STRING, enum: ['Tactical', 'Operational'] },
              budget: { type: Type.NUMBER, description: "Estimated budget in Millions ZAR" },
              lead: { type: Type.STRING, description: "Suggested lead role (e.g. Ops Lead)" }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Suggestion Error:", error);
    return [];
  }
};

export const generateRiskSuggestions = async (existingRisksContext: string): Promise<any[]> => {
  if (!apiKey) return [];

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a Risk Management Consultant.
      Current Risk Register: ${existingRisksContext}.
      
      Identify 3 NEW potential risks that might be overlooked.
      Consider: Climate resilience, Political changes, Supply chain, or Community fatigue.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              mitigation: { type: Type.STRING },
              impact: { type: Type.NUMBER, description: "1-5 scale" },
              likelihood: { type: Type.NUMBER, description: "1-5 scale" },
              owner: { type: Type.STRING }
            }
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Risk Suggestion Error:", error);
    return [];
  }
};
