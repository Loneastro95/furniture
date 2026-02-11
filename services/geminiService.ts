
import { GoogleGenAI, Type } from "@google/genai";
import { QuoteRequest, AIResponse } from "../types";

// Initializing the GenAI client using the process.env.API_KEY variable directly
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeQuoteRequest = async (request: QuoteRequest): Promise<AIResponse | null> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze this furniture request and provide a professional carpenter's initial thoughts:
        Item: ${request.furnitureType}
        Material Preference: ${request.material}
        Dimensions: ${request.dimensions}
        Details: ${request.description}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            estimatedDifficulty: { type: Type.STRING, description: "Level of craftsmanship required" },
            suggestedWoods: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "3 types of wood suitable for this project"
            },
            approximateTimeline: { type: Type.STRING, description: "Rough time estimate to build" },
            advice: { type: Type.STRING, description: "Short professional advice for the customer" }
          },
          required: ["estimatedDifficulty", "suggestedWoods", "approximateTimeline", "advice"]
        }
      }
    });

    // Access the .text property directly from the response object
    if (response.text) {
      return JSON.parse(response.text.trim()) as AIResponse;
    }
    return null;
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};
