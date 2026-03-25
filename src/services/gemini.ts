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

export const fetchProblemDescription = async (title: string, leetcodeUrl: string) => {
  const response = await fetch("/api/problem-description", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, leetcodeUrl }),
  });

  if (response.ok) {
    const data = await response.json();
    return data.description;
  }
  throw new Error("Failed to fetch problem description from server");
};

export const generateAnimationLogic = async (title: string, description: string): Promise<AnimationLogic> => {
  const response = await fetch("/api/animation-logic", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description }),
  });

  if (response.ok) {
    return await response.json();
  }
  throw new Error("Failed to generate animation logic from server");
};

export const verifyCode = async (problemTitle: string, code: string, language: string) => {
  const response = await fetch("/api/verify-code", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ problemTitle, code, language }),
  });

  if (response.ok) {
    return await response.json();
  }
  throw new Error("Failed to verify code from server");
};
