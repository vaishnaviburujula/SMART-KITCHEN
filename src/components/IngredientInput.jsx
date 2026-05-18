import { useState } from 'react';
import { FaTimes, FaPlus } from 'react-icons/fa';
import { useRecipes } from '../context/RecipeContext';

const IngredientInput = () => {
  const [inputValue, setInputValue] = useState('');
  const { ingredients, addIngredient, removeIngredient } = useRecipes();

  const handleAdd = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      addIngredient(inputValue.trim().toLowerCase());
      setInputValue('');
    }
  };

  return (
    <div className="ingredient-input-container glass-panel">
      <form onSubmit={handleAdd} className="input-group">
        <input
          type="text"
          className="ingredient-input"
          placeholder="e.g., tomato, cheese, onion..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          <FaPlus /> Add
        </button>
      </form>

      <div className="chips-container">
        {ingredients.map((ingredient, index) => (
          <div key={index} className="chip">
            {ingredient}
            <button onClick={() => removeIngredient(ingredient)} title="Remove">
              <FaTimes />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IngredientInput;
