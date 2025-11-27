import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Auth.css';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Login attempt', { email, password });
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2 className="auth-title">Connexion</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="votre@email.com"
                        />
                    </div>
                    <div className="form-group">
                        <label>Mot de passe</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            placeholder="••••••••"
                        />
                    </div>
                    <button type="submit" className="btn btn-primary auth-btn">Se connecter</button>
                </form>
                <div className="auth-footer">
                    Pas encore de compte ? <Link to="/register">S'inscrire</Link>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
