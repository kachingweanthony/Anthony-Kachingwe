import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.GEMINI_API_KEY || "";

export const getGeminiAnalytics = async (sensorData: any[]) => {
  if (!API_KEY) return "AI Analytics unavailable (Missing API Key)";

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const model = "gemini-3-flash-preview";

    const prompt = `
      Analyze the following real-time traffic sensor data from a smart city grid.
      Provide a brief (2-sentence maximum) summary of the overall city traffic health and one specific optimization recommendation for the most congested area. 
      Also, mention one specific road segment that is predicted to remain congestion-free (clear).

      Sensor Data: ${JSON.stringify(sensorData)}

      Format:
      Status: [Summary]
      Recommendation: [Action]
      Clear Segment: [Road Name]
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "No insights generated.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating AI insights.";
  }
};
