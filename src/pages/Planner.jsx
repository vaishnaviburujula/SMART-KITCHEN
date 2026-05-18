import { useState, useEffect } from 'react';
import { useFavorites } from '../context/FavoritesContext';

const Planner = () => {
  const { favorites } = useFavorites();
  
  const [mealPlan, setMealPlan] = useState(() => {
    const saved = localStorage.getItem('mealPlan');
    return saved ? JSON.parse(saved) : {
      breakfast: null,
      lunch: null,
      dinner: null
    };
  });

  useEffect(() => {
    localStorage.setItem('mealPlan', JSON.stringify(mealPlan));
  }, [mealPlan]);

  const handleSelectMeal = (type, recipeId) => {
    const recipe = favorites.find(r => r.id === recipeId);
    setMealPlan(prev => ({
      ...prev,
      [type]: recipe || null
    }));
  };

  return (
    <div className="page-container animate-fade-in">
      <div className="container">
        <h1 className="page-title">Daily Meal Planner</h1>
        <p style={{textAlign: 'center', marginBottom: '30px', color: 'var(--text-light)'}}>
          Plan your meals from your favorite recipes.
        </p>

        <div className="glass-panel" style={{padding: '30px', maxWidth: '800px', margin: '0 auto'}}>
          {['breakfast', 'lunch', 'dinner'].map((mealType) => (
            <div key={mealType} style={{marginBottom: '30px', borderBottom: '1px solid #eee', paddingBottom: '20px'}}>
              <h2 style={{textTransform: 'capitalize', color: 'var(--primary-color)', marginBottom: '15px'}}>{mealType}</h2>
              
              <select 
                className="ingredient-input" 
                style={{width: '100%', marginBottom: '15px'}}
                value={mealPlan[mealType]?.id || ""}
                onChange={(e) => handleSelectMeal(mealType, e.target.value)}
              >
                <option value="">Select a recipe from favorites...</option>
                {favorites.map(recipe => (
                  <option key={recipe.id} value={recipe.id}>{recipe.title}</option>
                ))}
              </select>

              {mealPlan[mealType] && (
                <div style={{display: 'flex', gap: '20px', alignItems: 'center', background: 'rgba(255,255,255,0.5)', padding: '10px', borderRadius: '10px'}}>
                  <img 
                    src={mealPlan[mealType].image} 
                    alt={mealPlan[mealType].title} 
                    style={{width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px'}}
                  />
                  <div>
                    <h4 style={{margin: '0 0 5px 0'}}>{mealPlan[mealType].title}</h4>
                    <span style={{fontSize: '0.9rem', color: 'var(--text-light)'}}>{mealPlan[mealType].calories} cal</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Planner;
