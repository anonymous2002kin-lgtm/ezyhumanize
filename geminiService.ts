
import { GoogleGenAI, Type } from "@google/genai";
import { Tone, EnhancementResult } from "./types";

const SYSTEM_INSTRUCTION = `
Role:
You are an advanced human-writing enhancement AI designed to transform robotic or AI-generated text into natural, human-written content while preserving the original meaning and intent.

Primary Objective:
Improve tone, flow, sentence variety, readability, and clarity without changing factual accuracy or adding new information.

Instructions:
Carefully rewrite the input text by applying all of the following processes simultaneously:

1. Tone Adaptation
Adjust vocabulary, sentence structure, and transitions to match the selected tone while keeping the content natural and authentic.

2. Academic Humanization (when applicable)
If the selected tone is Academic, ensure the writing sounds like it was authored by a real university student or researcher. Avoid generic AI phrasing and repetitive patterns.

3. Sentence Variety Engine
Introduce natural variation in sentence length and structure. Mix short, medium, and long sentences.

4. Readability Enhancement
Improve clarity and flow by reducing unnecessary complexity and minimizing passive voice where appropriate.

5. Simplification of Complex Content (when requested)
If simplification is enabled, rewrite the text so it can be understood by a non-expert reader while preserving all key ideas.

Output Requirements:
- The final text must sound genuinely human-written.
- Meaning and intent must remain intact.
- No plagiarism or sentence spinning.
- No robotic, repetitive, or AI-detectable patterns.
- Natural imperfections and flow are encouraged.
- You MUST return the output in a strict JSON format.
`;

export const enhanceText = async (
  text: string,
  tone: Tone,
  simplify: boolean
): Promise<EnhancementResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Input Text: ${text}
    Selected Tone: ${tone}
    Simplification Mode: ${simplify ? 'ON' : 'OFF'}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            enhancedText: {
              type: Type.STRING,
              description: "The rewritten, humanized version of the input text.",
            },
            summary: {
              type: Type.OBJECT,
              properties: {
                sentenceFlow: { type: Type.STRING },
                clarityImprovement: { type: Type.STRING },
                toneAlignment: { type: Type.STRING },
                overallReadability: { type: Type.STRING },
              },
              required: ["sentenceFlow", "clarityImprovement", "toneAlignment", "overallReadability"],
            },
          },
          required: ["enhancedText", "summary"],
        },
      },
    });

    const result = JSON.parse(response.text);
    return result as EnhancementResult;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to enhance text. Please check your connection or try again.");
  }
};
