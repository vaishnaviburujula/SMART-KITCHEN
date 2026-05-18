import { useNavigate } from 'react-router-dom';
import IngredientInput from '../components/IngredientInput';
import { useRecipes } from '../context/RecipeContext';
import { FaWandMagicSparkles } from 'react-icons/fa6';
import Loader from '../components/Loader';

const Home = () => {
  const { ingredients, generateRecipes, loading, error } = useRecipes();
  const navigate = useNavigate();

  const handleGenerate = async () => {
    if (ingredients.length > 0) {
      await generateRecipes();
      navigate('/recipes');
    }
  };

  return (
    <div className="page-container hero-section animate-fade-in">
      <div className="container">
        <h1 className="page-title">What's in your kitchen?</h1>
        <p className="hero-subtitle">
          Add your ingredients below and let AI create the perfect recipe for you.
        </p>

        <IngredientInput />

        {error && <div style={{ color: 'var(--danger-color)', margin: '20px 0' }}>{error}</div>}

        <div style={{ marginTop: '40px' }}>
          {loading ? (
            <Loader loading={loading} />
          ) : (
            <button 
              className="btn btn-primary" 
              onClick={handleGenerate}
              disabled={ingredients.length === 0}
              style={{ fontSize: '1.2rem', padding: '15px 40px' }}
            >
              <FaWandMagicSparkles /> Generate Magic Recipes
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
