import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Veuillez saisir email et mot de passe.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Identifiants invalides");
      }

      localStorage.setItem("isAuthenticated", "true");
      localStorage.setItem("token", data.token);
      localStorage.setItem("currentUser", JSON.stringify(data.user));
      
      onLoginSuccess();
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };


  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-branding">
          <h2>ATELIER AICHA</h2>
          <p>L'excellence du tissage traditionnel allié à la gestion moderne.</p>
        </div>
        
        <div className="login-form-section">
          <div className="form-header">
            <span className="form-subtitle">Connexion sécurisée</span>
            <h3>Bienvenue</h3>
            <p>Connectez-vous pour gérer vos commandes</p>
          </div>
          
          <form onSubmit={handleLogin}>
            {error && <div className="error-message">{error}</div>}
            
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                className="form-control"
                type="email"
                autoComplete="email"
                placeholder="votre@email.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Mot de passe</label>
              <input
                id="password"
                className="form-control"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary">Se Connecter</button>
          </form>
          
          <div className="form-footer">
            <p>Pas encore de compte ? <Link to="/register">Créer un compte</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;