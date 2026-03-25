import { GoogleGenAI, Type } from "@google/genai";

let aiInstance: GoogleGenAI | null = null;

function getAI() {
  if (!aiInstance) {
    // Try both common names for the key
    const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
    if (!apiKey || apiKey === "undefined" || apiKey === "") {
      throw new Error("GEMINI_API_KEY is not defined or is invalid in the server environment");
    }
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
}

export interface AnimationStep {
  explanation: string;
  state: any;
  highlightedIndices?: number[];
  pointers?: Record<string, number>;
  currentValue?: any;
}

export interface AnimationLogic {
  visualType: 'array' | 'grid' | 'tree' | 'graph' | 'string';
  initialData: any;
  steps: AnimationStep[];
}

export const fetchProblemDescriptionServer = async (title: string, leetcodeUrl: string) => {
  const ai = getAI();
  const model = ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Fetch and provide the ACTUAL LeetCode problem description for: "${title}".
    Use the provided URL for context: ${leetcodeUrl}
    
    Include:
    1. Problem Statement
    2. Constraints
    3. Example Input/Output
    
    Return the response in a clean Markdown format. Ensure it matches the official LeetCode description as closely as possible.`,
    config: {
      tools: [{ urlContext: {} }, { googleSearch: {} }]
    }
  });

  const response = await model;
  return response.text || "Description not available.";
};

export const generateAnimationLogicServer = async (title: string, description: string): Promise<AnimationLogic> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Design a step-by-step visualization for the DSA problem: "${title}".
    Description: ${description}
    
    Return a JSON object that describes how to animate this problem.
    The JSON must follow this schema:
    {
      "visualType": "array" | "grid" | "tree" | "graph" | "string",
      "initialData": any, // e.g., [1, 8, 6, 2] for array, [[0,1],[1,0]] for grid
      "steps": [
        {
          "explanation": "string",
          "state": any, // the current state of the data structure (MUST match visualType format, e.g., an array for 'array')
          "highlightedIndices": [number], // indices to highlight (for grid, use r * cols + c)
          "pointers": { "name": index }, // e.g., { "L": 0, "R": 5 }
          "currentValue": any // e.g., current sum, area, or result (can be string, number, or object)
        }
      ]
    }
    
    Example for "Two Sum":
    {
      "visualType": "array",
      "initialData": [2, 7, 11, 15],
      "steps": [
        { "explanation": "Checking 2 and 7", "state": [2, 7, 11, 15], "highlightedIndices": [0, 1], "currentValue": 9 }
      ]
    }
    
    Provide 5-10 meaningful steps that walk through a small example. Ensure "state" is ALWAYS provided for each step and is NOT an empty object.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          visualType: { type: Type.STRING, enum: ["array", "grid", "tree", "graph", "string"] },
          initialData: { type: Type.TYPE_UNSPECIFIED },
          steps: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                explanation: { type: Type.STRING },
                state: { type: Type.TYPE_UNSPECIFIED },
                highlightedIndices: { type: Type.ARRAY, items: { type: Type.NUMBER } },
                pointers: { type: Type.OBJECT },
                currentValue: { type: Type.TYPE_UNSPECIFIED }
              },
              required: ["explanation", "state"]
            }
          }
        },
        required: ["visualType", "initialData", "steps"]
      }
    }
  });

  return JSON.parse(response.text || "{}") as AnimationLogic;
};

export const verifyCodeServer = async (problemTitle: string, code: string, language: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Act as a LeetCode judge. Check if the following ${language} code correctly solves the problem: "${problemTitle}".
    
    Code:
    ${code}
    
    Return a JSON object:
    {
      "success": boolean,
      "feedback": "string", // Brief explanation of why it passed or failed
      "runtime": number, // Estimated runtime in ms
      "memory": number // Estimated memory in MB
    }`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          success: { type: Type.BOOLEAN },
          feedback: { type: Type.STRING },
          runtime: { type: Type.NUMBER },
          memory: { type: Type.NUMBER }
        },
        required: ["success", "feedback", "runtime", "memory"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
};
