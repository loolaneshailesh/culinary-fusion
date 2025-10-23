import { GoogleGenAI, Type } from "@google/genai";
import type { Recipe, FusionResult } from '../types';

// FIX: Use process.env.API_KEY as per guidelines, which also resolves the TypeScript error.
if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const recipeSchema = {
  type: Type.OBJECT,
  properties: {
    recipeName: { type: Type.STRING },
    description: { type: Type.STRING },
    prepTime: { type: Type.STRING },
    cookTime: { type: Type.STRING },
    servings: { type: Type.STRING },
    ingredients: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    instructions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
  },
  required: ['recipeName', 'description', 'ingredients', 'instructions'],
};

export const generateRecipe = async (dishName: string): Promise<Recipe> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate a detailed recipe for ${dishName}.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
      },
    });
    
    const text = response.text.trim();
    return JSON.parse(text) as Recipe;

  } catch (error) {
    console.error("Error generating recipe:", error);
    throw new Error("Failed to generate recipe. Please try again.");
  }
};

export const generateRecipeFromIngredients = async (ingredients: string[]): Promise<Recipe> => {
  if (ingredients.length === 0) {
    throw new Error("Please provide at least one ingredient.");
  }
  try {
    const ingredientsString = ingredients.join(', ');
    const prompt = `
      Create a delicious and creative recipe primarily using the following ingredients: ${ingredientsString}.
      
      You can assume common pantry staples like oil, salt, pepper, basic spices (like garlic powder or paprika), and water are available. If one or two other minor ingredients are absolutely necessary to make a complete and coherent dish, you may include them.
      
      Please generate a complete recipe with a creative name, a brief description, prep time, cook time, servings, a full ingredient list, and step-by-step instructions.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
      },
    });

    const text = response.text.trim();
    return JSON.parse(text) as Recipe;

  } catch (error) {
    console.error("Error generating recipe from ingredients:", error);
    throw new Error("Failed to generate a recipe from the provided ingredients. Please try a different combination.");
  }
};

export const modifyRecipe = async (originalRecipe: string, modificationRequest: string): Promise<Recipe> => {
  try {
    const prompt = `
      Original Recipe:
      ---
      ${originalRecipe}
      ---
      Modification Request: ${modificationRequest}

      Please analyze the original recipe and the modification request. Then, generate a new, complete recipe that incorporates the requested changes. Ensure the output includes a new recipe name if appropriate, description, prep time, cook time, servings, a complete list of modified ingredients, and step-by-step instructions.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
      },
    });

    const text = response.text.trim();
    return JSON.parse(text) as Recipe;

  } catch (error) {
    console.error("Error modifying recipe:", error);
    throw new Error("Failed to modify the recipe. Please check the inputs and try again.");
  }
};


const fusionAnalysisSchema = {
    type: Type.OBJECT,
    properties: {
        dishName: { type: Type.STRING, description: "A creative and catchy name for the resulting dish." },
        description: { type: Type.STRING, description: "A detailed description of the imagined dish, its appearance, and aroma." },
        tasteProfile: { type: Type.STRING, description: "A description of the likely taste profile (e.g., sweet, sour, umami, bitter, salty) and any unusual combinations." },
        texture: { type: Type.STRING, description: "The potential texture of the combined food." },
        edibilityScore: { type: Type.NUMBER, description: "A score from 1 to 10 on how edible this combination might be. 1 is 'do not attempt', 10 is 'surprisingly delicious'." },
        warning: { type: Type.STRING, description: "A brief warning or humorous note if the combination is particularly strange. Null if not needed." }
    },
    required: ["dishName", "description", "tasteProfile", "texture", "edibilityScore"]
};


export const analyzeAndVisualizeFoodFusion = async (ingredients: string[]): Promise<FusionResult> => {
    try {
        const ingredientsString = ingredients.join(', ');
        const analysisPrompt = `Imagine a dish made by mixing the following ingredients: ${ingredientsString}. Analyze this combination and provide a creative name, a description of the appearance and taste, its texture, and an edibility score from 1 to 10. Also, provide a warning if it sounds dangerous or particularly disgusting.`;

        // 1. Get textual analysis
        const analysisResponse = await ai.models.generateContent({
            model: "gemini-2.5-pro",
            contents: analysisPrompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: fusionAnalysisSchema,
            }
        });

        const analysisResult = JSON.parse(analysisResponse.text.trim());

        // 2. Generate image based on analysis
        const imagePrompt = `A photorealistic, magazine-quality photo of a dish called "${analysisResult.dishName}". It's described as: ${analysisResult.description}. The dish is made from ${ingredientsString}. Make it look as realistic as possible, even if the combination is bizarre.`;

        const imageResponse = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: imagePrompt,
            config: {
                numberOfImages: 1,
                aspectRatio: '1:1',
                outputMimeType: "image/jpeg"
            }
        });
        
        if (!imageResponse.generatedImages || imageResponse.generatedImages.length === 0) {
            throw new Error("Image generation failed to produce an image.");
        }

        const base64Image = imageResponse.generatedImages[0].image.imageBytes;
        const imageUrl = `data:image/jpeg;base64,${base64Image}`;

        return {
            ...analysisResult,
            imageUrl: imageUrl
        };
    } catch (error) {
        console.error("Error in food fusion analysis:", error);
        throw new Error("Failed to analyze the food combination. It might be too weird even for AI!");
    }
};