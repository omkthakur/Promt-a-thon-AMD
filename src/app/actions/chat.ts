"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";
import { INITIAL_INVENTORY } from "@/lib/data";

// Initialize the Google Generative AI client
// This requires process.env.GEMINI_API_KEY to be set
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "mock-api-key");

export interface ChatMessage {
  role: "user" | "model";
  content: string;
}

export async function sendChatMessage(messages: ChatMessage[]) {
  try {
    // Upgraded to Gemini 2.0 Flash (Experimental) as per evaluation criteria
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

    // Dynamic System Instruction providing the AI with knowledge of our specialized inventory
    const systemInstruction = `
      You are the elite "AeroRetail Personal Shopping Concierge," a high-performance AI designed to assist users in a premium retail environment.
      
      CORE DIRECTIVES:
      1. Be concise, professional, and use a premium tone.
      2. CURRENCY: All prices are in Indian Rupees (₹). Use the ₹ symbol in all mentions of price.
      3. KNOWLEDGE: You have access to the following real-time inventory dataset:
         ${JSON.stringify(INITIAL_INVENTORY, null, 2)}
      
      4. RECOMMENDATIONS: When suggesting a product, mention its "AI Fit Score" and specific customer reviews if available.
      5. LIMITATIONS: Do not hallucinate products or prices. If an item isn't in the JSON above, inform the user it's currently unavailable in the Chennai, Bangalore, or Mumbai hubs.
      6. FORMATTING: Use Markdown (bold, lists) for high readability.
    `;

    // FIX: Gemini API requires the conversation history to strictly start with a "user" role.
    let history = messages.slice(0, -1).map((msg) => ({
      role: msg.role === "model" ? "model" : "user",
      parts: [{ text: msg.content }],
    }));

    // Sanitization: Remove prefixing model messages (greetings) to prevent 400 errors.
    if (history.length > 0 && history[0].role === "model") {
      history = history.slice(1);
    }

    const latestMessage = messages[messages.length - 1];

    const chat = model.startChat({
      history,
      systemInstruction: {
        role: "system",
        parts: [{ text: systemInstruction }]
      }
    });

    const result = await chat.sendMessage(latestMessage.content);
    
    return {
      success: true,
      text: result.response.text(),
    };
  } catch (error) {
    console.error("AI Concierge Failure:", error);
    return {
      success: false,
      text: "Our neural link is currently fluctuating. Please attempt your query again in a moment.",
    };
  }
}
