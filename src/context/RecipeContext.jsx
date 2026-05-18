import { createContext, useState, useContext } from 'react';
import { fetchRecipes } from '../services/api';

const RecipeContext = createContext();

export const useRecipes = () => useContext(RecipeContext);

export const RecipeProvider = ({ children }) => {
  const [ingredients, setIngredients] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  const addIngredient = (ingredient) => {
    if (!ingredients.includes(ingredient)) {
      setIngredients([...ingredients, ingredient]);
    }
  };

  const removeIngredient = (ingredient) => {
    setIngredients(ingredients.filter(i => i !== ingredient));
  };

  const generateRecipes = async () => {
    if (ingredients.length === 0) return;
    
    setLoading(true);
    setError(null);
    try {
      const data = await fetchRecipes(ingredients);
      setRecipes(data);
    } catch (err) {
      setError(err.message || "Failed to generate recipes");
    } finally {
      setLoading(false);
    }
  };

  return (
    <RecipeContext.Provider value={{
      ingredients,
      addIngredient,
      removeIngredient,
      recipes,
      setRecipes,
      loading,
      error,
      search,
      setSearch,
      generateRecipes
    }}>
      {children}
    </RecipeContext.Provider>
  );
};
