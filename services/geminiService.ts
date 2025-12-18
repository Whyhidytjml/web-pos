
import { GoogleGenAI } from "@google/genai";
import { OrderItem, Product } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getSmartUpsell = async (currentItems: OrderItem[], availableProducts: Product[]) => {
  if (currentItems.length === 0) return null;

  const itemNames = currentItems.map(i => i.name).join(", ");
  const menuNames = availableProducts.map(p => p.name).join(", ");

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `The guest currently has these items: ${itemNames}. 
                 Based on the full menu: ${menuNames}, suggest ONE additional item that would pair perfectly for an aesthetic cafe experience. 
                 Provide a very short, elegant 1-sentence explanation why.
                 Format the output strictly as JSON: {"item": "Name of Item", "reason": "Reason"}`
    });

    const text = response.text || "{}";
    const cleaned = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleaned);
  } catch (error) {
    console.error("Gemini Upsell Error:", error);
    return null;
  }
};

export const getDailyInsights = async (completedOrders: any[]) => {
  try {
    const dataSummary = JSON.stringify(completedOrders.map(o => ({ total: o.total, items: o.items.length })));
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze these daily sales: ${dataSummary}. Give a sophisticated, 2-sentence summary of the business health and a recommendation for tomorrow's inventory focus.`
    });
    return response.text;
  } catch (error) {
    return "Analyzing sales trends... Please check back in a moment.";
  }
};
