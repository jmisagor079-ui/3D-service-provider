
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getServiceRecommendation = async (userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a helpful business consultant for NovaNexus Digital Solutions. 
      We offer: Web Hosting, Backend Dev, Domain Setup, Marketing (FB, Google, IG), Automation Dev, Pre-made Themes.
      
      User says: "${userPrompt}"
      
      Task: Recommend the best 1-2 services for their specific needs. Keep it professional, brief (under 50 words), and encouraging.`,
    });
    return response.text || "I'd be happy to discuss your digital needs. Based on what you said, a custom automation or web development package might be perfect.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting to my knowledge base, but our team can help you with web hosting, automation, and more!";
  }
};
