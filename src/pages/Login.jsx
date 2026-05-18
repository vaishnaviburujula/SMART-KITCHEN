import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // If user tried to access a protected route, redirect them back there after login
  const from = location.state?.from?.pathname || "/";

  const handleLogin = (e) => {
    e.preventDefault();
    login();
    navigate(from, { replace: true });
  };

  return (
    <div className="page-container animate-fade-in" style={{display: 'flex', alignItems: 'center'}}>
      <div className="login-container glass-panel">
        <h2 style={{color: 'var(--primary-color)'}}>Welcome Back</h2>
        <p style={{color: 'var(--text-light)', marginTop: '10px'}}>Sign in to save recipes and plan meals</p>
        
        <form className="login-form" onSubmit={handleLogin}>
          <input 
            type="email" 
            placeholder="Email address" 
            className="login-input" 
            required 
            defaultValue="demo@smartkitchen.com"
          />
          <input 
            type="password" 
            placeholder="Password" 
            className="login-input" 
            required 
            defaultValue="password"
          />
          <button type="submit" className="btn btn-primary" style={{marginTop: '10px'}}>
            Sign In
          </button>
        </form>
        <p style={{fontSize: '0.8rem', color: '#999', marginTop: '20px'}}>
          (Demo mode: Just click Sign In)
        </p>
      </div>
    </div>
  );
};

export default Login;
