import { GoogleGenerativeAI } from '@google/generative-ai';
import { v4 as uuidv4 } from 'uuid';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
let genAI = null;

if (apiKey) {
  genAI = new GoogleGenerativeAI(apiKey);
}

export const fetchRecipes = async (ingredients) => {
  if (!genAI) throw new Error("Gemini API key is missing");
  
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `
  You are a professional chef. I have the following ingredients: ${ingredients.join(', ')}.
  Please generate 6 different recipes I can make primarily using these ingredients. You can assume I have basic pantry items like salt, pepper, oil, and water.
  
  Return the response strictly in the following JSON format. Do not include markdown code block formatting like \`\`\`json. Just the raw JSON array.
  [
    {
      "id": "generate_a_unique_string",
      "title": "Recipe Title",
      "calories": 450,
      "cookTime": "30 mins",
      "cuisine": "Italian",
      "ingredients": ["ingredient 1", "ingredient 2"],
      "instructions": ["step 1", "step 2"]
    }
  ]
  `;

  try {
    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    
    // Clean up response if it contains markdown
    let cleanJson = responseText;
    if (cleanJson.startsWith('\`\`\`json')) {
      cleanJson = cleanJson.replace(/^\`\`\`json\n/, '').replace(/\n\`\`\`$/, '');
    } else if (cleanJson.startsWith('\`\`\`')) {
      cleanJson = cleanJson.replace(/^\`\`\`\n/, '').replace(/\n\`\`\`$/, '');
    }

    const recipes = JSON.parse(cleanJson);
    
    // Ensure unique IDs and valid food images
    return recipes.map(recipe => {
      const uniqueId = recipe.id || uuidv4();
      
      // Generate a simple number from the title to use as a consistent seed
      const hash = (recipe.title || uniqueId).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      
      return {
        ...recipe,
        id: uniqueId,
        image: `https://loremflickr.com/500/300/food,meal?lock=${hash}`
      };
    });
  } catch (error) {
    console.error("Error fetching recipes from Gemini:", error);
    throw error;
  }
};
