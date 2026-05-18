import { useParams, Link } from 'react-router-dom';
import { useRecipes } from '../context/RecipeContext';
import { useFavorites } from '../context/FavoritesContext';
import { FaClock, FaFireAlt, FaHeart, FaRegHeart, FaArrowLeft } from 'react-icons/fa';

const RecipeDetails = () => {
  const { id } = useParams();
  const { recipes } = useRecipes();
  const { favorites, isFavorite, addFavorite, removeFavorite } = useFavorites();

  // Recipe might be in the generated recipes array OR in favorites
  const recipe = recipes.find(r => r.id === id) || favorites.find(r => r.id === id);

  if (!recipe) {
    return (
      <div className="page-container container">
        <div className="empty-state">
          <h2>Recipe not found</h2>
          <Link to="/recipes" className="btn btn-primary" style={{marginTop: '20px'}}>Go Back</Link>
        </div>
      </div>
    );
  }

  const favorite = isFavorite(recipe.id);

  const toggleFavorite = () => {
    if (favorite) {
      removeFavorite(recipe.id);
    } else {
      addFavorite(recipe);
    }
  };

  return (
    <div className="page-container container animate-fade-in">
      <Link to={-1} className="btn btn-outline" style={{marginBottom: '30px'}}>
        <FaArrowLeft /> Back
      </Link>
      
      <div className="details-container glass-panel">
        <div>
          <img src={recipe.image} alt={recipe.title} className="details-image" />
        </div>
        
        <div className="details-content">
          <h1>{recipe.title}</h1>
          
          <div className="details-meta">
            {recipe.calories && (
              <span><FaFireAlt color="#ff6b6b"/> {recipe.calories} Calories</span>
            )}
            {recipe.cookTime && (
              <span><FaClock color="#4ecdc4"/> {recipe.cookTime}</span>
            )}
            {recipe.cuisine && (
              <span style={{fontWeight: 'bold'}}>Cuisine: {recipe.cuisine}</span>
            )}
            <button 
              className={`btn-icon ${favorite ? 'active' : ''}`} 
              onClick={toggleFavorite}
              style={{marginLeft: 'auto'}}
            >
              {favorite ? <FaHeart /> : <FaRegHeart />}
            </button>
          </div>

          <div>
            <h3>Ingredients</h3>
            <ul className="ingredients-list">
              {recipe.ingredients?.map((ing, idx) => (
                <li key={idx}>{ing}</li>
              ))}
            </ul>
          </div>

          <div style={{marginTop: '30px'}}>
            <h3>Instructions</h3>
            <ol className="instructions-list">
              {recipe.instructions?.map((inst, idx) => (
                <li key={idx}>{inst}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;
