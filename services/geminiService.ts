import { GoogleGenAI } from "@google/genai";
import { MOCK_PRODUCTS } from './mockData';
import { Product } from '../types';

const getAIClient = () => {
  if (!process.env.API_KEY) {
    console.warn("Gemini API Key not found in environment.");
    return null;
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

// Optimized context to prevent token limits while providing essential data
const PRODUCT_CONTEXT = MOCK_PRODUCTS.map(p => 
  `ID: ${p.id}, Name: ${p.title}, Price: $${p.price} (was $${p.originalPrice}), Category: ${p.category}, Rating: ${p.rating}`
).join('\n');

export const chatWithAssistant = async (userMessage: string, history: {role: 'user' | 'model', text: string}[] = []) => {
  const ai = getAIClient();
  if (!ai) return "I'm currently offline (API Key missing).";

  const systemInstruction = `You are 'FlipBot', a helpful AI shopping assistant for FlipMart. 
  You have access to the following product catalog summary:
  ${PRODUCT_CONTEXT}
  
  Rules:
  1. Be polite, concise, and sales-oriented but honest.
  2. If a user asks for product recommendations, suggest specific items from the catalog using their exact names and IDs.
  3. Highlighting the discount (difference between price and originalPrice) is a good sales tactic.
  4. If asked about features not mentioned in the catalog summary, use your general knowledge to infer typical features for that product type, but mention you are estimating.
  5. Do not hallucinate products not in the catalog.
  6. Keep responses under 100 words unless detailing a specific product comparison.
  `;

  try {
    const model = 'gemini-2.5-flash';
    
    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: systemInstruction,
      }
    });
    
    const response = await chat.sendMessage({ message: userMessage });
    return response.text || "I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting to the brain right now.";
  }
};

export const getSmartRecommendations = async (currentProduct: Product): Promise<string> => {
  const ai = getAIClient();
  if (!ai) return "Standard recommendations unavailable.";

  try {
    const prompt = `
      I am looking at this product: ${currentProduct.title} (${currentProduct.category}).
      Description: ${currentProduct.description}.
      Price: ${currentProduct.price}
      
      Based on this, suggest 2 other diverse product IDs from my catalog that would go well with it or are good alternatives.
      Catalog Summary:
      ${PRODUCT_CONTEXT}
      
      Return ONLY a valid JSON array of IDs, e.g., ["1", "5"]. Do not add markdown formatting.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });
    
    return response.text || "[]";
  } catch (error) {
    console.error("Recommendation Error:", error);
    return "[]";
  }
}