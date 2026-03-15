import axios from "axios";
import OpenAI from "openai";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function askOpenRouter(messages) {
  if (!Array.isArray(messages) || messages.length === 0) {
    throw new Error("Messages array is empty.");
  }

  const openRouterKey = process.env.OPENROUTER_API_KEY;
  const xAIKey = process.env.XAI_API_KEY;
  const geminiKey = process.env.GEMINI_API_KEY;

  // 1. Try OpenRouter if key is available
  if (openRouterKey) {
    try {
      const response = await axios.post(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          model: "openai/gpt-4o-mini",
          messages,
        },
        {
          headers: {
            Authorization: `Bearer ${openRouterKey}`,
            "Content-Type": "application/json",
          },
        }
      );

      let content = response?.data?.choices?.[0]?.message?.content;
      if (content && content.trim()) {
        return content.replace(/^```json\n?|```$/gi, "").trim();
      }

    } catch (error) {
      console.error("OpenRouter Error:", error?.response?.data || error.message);
    }
  }

  // 2. Fallback to xAI (Grok) if key is available
  if (xAIKey) {
    try {
      const xAI = new OpenAI({
        apiKey: xAIKey,
        baseURL: "https://api.x.ai/v1",
      });
      const response = await xAI.chat.completions.create({
        model: "grok-2",
        messages,
      });
      let content = response.choices[0].message.content;
      if (content && content.trim()) {
        return content.replace(/^```json\n?|```$/gi, "").trim();
      }

    } catch (error) {
      console.error("xAI Error:", error.message);
    }
  }

  // 3. Fallback to Gemini if key is available
  if (geminiKey) {
    try {
      const genAI = new GoogleGenerativeAI(geminiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      
      // Convert messages to a single prompt for Gemini fallback
      const prompt = messages.map(m => `${m.role.toUpperCase()}: ${m.content}`).join("\n\n");
      const result = await model.generateContent(prompt);
      let content = result.response.text();
      if (content && content.trim()) {
        return content.replace(/^```json\n?|```$/gi, "").trim();
      }

    } catch (error) {
      console.error("Gemini Error:", error.message);
    }
  }

  throw new Error("Missing AI API keys. Please configure OPENROUTER_API_KEY, XAI_API_KEY, or GEMINI_API_KEY in your .env file.");
}

