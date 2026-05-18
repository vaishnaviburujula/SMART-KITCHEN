import { Link } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';
import RecipeCard from '../components/RecipeCard';
import { FaSearch, FaArrowLeft } from 'react-icons/fa';

const Recipes = () => {
  const { recipes, search, setSearch } = useRecipes();

  const filteredRecipes = recipes.filter(recipe => {
    const searchLower = search.toLowerCase();
    return recipe.title.toLowerCase().includes(searchLower) ||
    (recipe.cuisine && recipe.cuisine.toLowerCase().includes(searchLower)) ||
    (recipe.ingredients && recipe.ingredients.some(ing => ing.toLowerCase().includes(searchLower)));
  });

  return (
    <div className="page-container animate-fade-in">
      <div className="container">
        <h1 className="page-title">Your Custom Recipes</h1>
        
        {recipes.length > 0 ? (
          <>
            <div className="search-container">
              <FaSearch className="search-icon" />
              <input 
                type="text" 
                className="search-input" 
                placeholder="Search recipes or cuisine..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="recipes-grid">
              {filteredRecipes.map(recipe => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
            
            {filteredRecipes.length === 0 && (
              <div className="empty-state">
                <h3>No recipes match your search.</h3>
              </div>
            )}
          </>
        ) : (
          <div className="empty-state glass-panel" style={{maxWidth: '600px', margin: '0 auto'}}>
            <div className="empty-icon">🍳</div>
            <h2>No recipes generated yet</h2>
            <p style={{margin: '20px 0'}}>Go back to the home page to add ingredients and generate some magic!</p>
            <Link to="/" className="btn btn-primary"><FaArrowLeft /> Back to Home</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Recipes;
