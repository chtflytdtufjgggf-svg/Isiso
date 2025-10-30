
import { GoogleGenAI, Type } from "@google/genai";
import { Language, Recipe } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const recipeSchema = {
  type: Type.OBJECT,
  properties: {
    recipeName: {
      type: Type.STRING,
      description: "The name of the recipe.",
    },
    description: {
      type: Type.STRING,
      description: "A brief, enticing description of the dish.",
    },
    ingredients: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING,
        description: "An ingredient with its quantity, e.g., '1 cup of flour'."
      },
      description: "The list of ingredients for the recipe.",
    },
    instructions: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING,
        description: "A single step in the cooking instructions."
      },
      description: "The step-by-step instructions for preparing the dish.",
    },
  },
  required: ["recipeName", "description", "ingredients", "instructions"],
};

export const fetchRecipe = async (language: Language): Promise<Recipe> => {
  const langInstruction = language === 'ar' 
    ? "The entire response, including all field values in the JSON schema, must be in Arabic." 
    : "The entire response, including all field values in the JSON schema, must be in English.";
  
  const prompt = `Generate a popular and delicious 'recipe of the day'. It should be a complete recipe that is well-loved. ${langInstruction}`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
        temperature: 0.8,
      },
    });

    const jsonText = response.text.trim();
    const recipeData: Recipe = JSON.parse(jsonText);
    
    // Basic validation to ensure the structure is correct
    if (!recipeData.recipeName || !Array.isArray(recipeData.ingredients) || !Array.isArray(recipeData.instructions)) {
        throw new Error("Invalid recipe format received from API");
    }

    return recipeData;
  } catch (error) {
    console.error("Error fetching recipe from Gemini API:", error);
    throw new Error("Failed to generate recipe.");
  }
};
