import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext';
import { RecipeProvider } from './context/RecipeContext';
import { FavoritesProvider } from './context/FavoritesContext';
import './styles/index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <RecipeProvider>
          <FavoritesProvider>
            <App />
          </FavoritesProvider>
        </RecipeProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
