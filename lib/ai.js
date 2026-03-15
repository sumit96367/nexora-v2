import { GoogleGenerativeAI } from "@google/generative-ai";
import OpenAI from "openai";
import axios from "axios";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const XAI_API_KEY = process.env.XAI_API_KEY;
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

// Initialize clients
const genAI = GEMINI_API_KEY ? new GoogleGenerativeAI(GEMINI_API_KEY) : null;
const xAI = XAI_API_KEY ? new OpenAI({
    apiKey: XAI_API_KEY,
    baseURL: "https://api.x.ai/v1",
}) : null;

export async function generateWithAI(prompt) {
    // 1. Try OpenRouter if available (Primary)
    if (OPENROUTER_API_KEY) {
        try {
            const response = await axios.post(
                "https://openrouter.ai/api/v1/chat/completions",
                {
                    model: "openai/gpt-4o-mini",
                    messages: [{ role: "user", content: prompt }],
                },
                {
                    headers: {
                        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            const content = response?.data?.choices?.[0]?.message?.content;
            if (content) {
                return {
                    modelName: "openrouter/gpt-4o-mini",
                    result: {
                        response: {
                           text: () => content,
                        }
                    }
                };
            }
        } catch (error) {
            console.error("OpenRouter Error in Dashboard:", error.message);
        }
    }

    // 2. Try Grok (xAI) if key is available
    if (xAI && XAI_API_KEY) {
        try {
            // Try grok-2 as it's more stable in many API tiers than grok-beta
            const response = await xAI.chat.completions.create({
                model: "grok-2",
                messages: [{ role: "user", content: prompt }],
            });

            return {
                modelName: "grok-2",
                result: {
                    response: {
                        text: () => response.choices[0].message.content,
                    },
                },
            };
        } catch (error) {
            console.error("Grok Error (grok-2):", error.message);
            console.log("Falling back to Gemini...");
        }
    }

    // 3. Fallback to Gemini if available
    if (genAI && GEMINI_API_KEY) {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        try {
            const result = await model.generateContent(prompt);
            return {
                modelName: "gemini-1.5-flash",
                result,
            };
        } catch (error) {
            console.error("Gemini Error:", error.message);
            // Try gemini-pro as last resort
            try {
                const proModel = genAI.getGenerativeModel({ model: "gemini-pro" });
                const proResult = await proModel.generateContent(prompt);
                return {
                    modelName: "gemini-pro",
                    result: proResult,
                };
            } catch (proError) {
                throw proError;
            }
        }
    }

    throw new Error("No AI API keys configured (OPENROUTER, XAI, or GEMINI)");
}
