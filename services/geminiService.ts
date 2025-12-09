import { GoogleGenAI, Type } from "@google/genai";
import { BEST_SELLERS, EDITORS_CHOICE } from "../constants";

// Combine data for the AI context
const ALL_BOOKS = [...BEST_SELLERS, ...EDITORS_CHOICE];

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIRecommendation = async (userQuery: string): Promise<string> => {
  try {
    const context = JSON.stringify(ALL_BOOKS.map(b => ({ title: b.title, author: b.author, category: b.category })));
    
    const prompt = `
      You are an expert AI Librarian for a bookstore called "Bukanesia".
      You are helpful, friendly, and knowledgeable.
      
      Here is our current catalog of popular books:
      ${context}
      
      The user asks: "${userQuery}"
      
      Please recommend a book from our catalog if it matches, or suggest a general genre/title if we don't have it.
      Keep the response short (under 50 words), engaging, and encouraging.
      If recommending a book from our catalog, mention it clearly.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Maaf, saya sedang merapikan rak buku. Coba tanya lagi nanti ya!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Maaf, sistem rekomendasi sedang sibuk. Silakan jelajahi kategori kami!";
  }
};