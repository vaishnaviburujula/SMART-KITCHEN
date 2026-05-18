import { Link } from 'react-router-dom';
import { FaClock, FaFireAlt, FaHeart, FaRegHeart } from 'react-icons/fa';
import { useFavorites } from '../context/FavoritesContext';

const RecipeCard = ({ recipe }) => {
  const { title, image, calories, cookTime, id } = recipe;// destructing recipe object to get necessary properties
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  const favorite = isFavorite(id);

  const toggleFavorite = (e) => {
    e.preventDefault(); // Prevent navigating to details if clicking heart
    if (favorite) {
      removeFavorite(id);
    } else {
      addFavorite(recipe);
    }
  };

  return (
    <Link to={`/recipe/${id}`} className="recipe-card glass-panel">
      <img src={image} alt={title} className="card-image" loading="lazy" />
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <div className="card-meta">
          {calories && (
            <span className="card-meta-item">
              <FaFireAlt color="#ff6b6b" /> {calories} cal
            </span>
          )}
          {cookTime && (
            <span className="card-meta-item">
              <FaClock color="#4ecdc4" /> {cookTime}
            </span>
          )}
        </div>
        <div className="card-actions">
          <button 
            className={`btn-icon ${favorite ? 'active' : ''}`} 
            onClick={toggleFavorite}
            title={favorite ? "Remove from Favorites" : "Add to Favorites"}
          >
            {favorite ? <FaHeart /> : <FaRegHeart />}
          </button>
          <span className="btn btn-outline" style={{flex: 1}}>View Recipe</span>
        </div>
      </div>
    </Link>
  );
};

export default RecipeCard;
