import { useFavorites } from '../context/FavoritesContext';
import RecipeCard from '../components/RecipeCard';
import { Link } from 'react-router-dom';

const Favorites = () => {
  const { favorites } = useFavorites();

  return (
    <div className="page-container animate-fade-in">
      <div className="container">
        <h1 className="page-title">Your Favorite Recipes</h1>
        
        {favorites.length > 0 ? (
          <div className="recipes-grid">
            {favorites.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="empty-state glass-panel" style={{maxWidth: '600px', margin: '0 auto'}}>
            <div className="empty-icon">❤️</div>
            <h2>No favorites yet!</h2>
            <p style={{margin: '20px 0'}}>Start exploring recipes and save the ones you love.</p>
            <Link to="/recipes" className="btn btn-primary">Find Recipes</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
