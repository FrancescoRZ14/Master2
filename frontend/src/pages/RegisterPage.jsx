import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../services/api';
import '../styles/Auth.css';

const RegisterPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('Sales');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await register(name, email, password, role);
            alert('Inscription réussie ! Vous pouvez maintenant vous connecter.');
            navigate('/login');
        } catch (error) {
            alert('Erreur lors de l\'inscription');
            console.error(error);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2 className="auth-title">Inscription</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Nom complet</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            placeholder="Jean Dupont"
                        />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="jean@exemple.com"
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
                    <div className="form-group">
                        <label>Rôle</label>
                        <select
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                        >
                            <option value="Sales">Commercial</option>
                            <option value="ProductionManager">Gestionnaire de Production</option>
                            <option value="Designer">Designer</option>
                            <option value="MachineOperator">Opérateur Machine</option>
                            <option value="Logistics">Logistique</option>
                            <option value="Admin">Administrateur</option>
                        </select>
                    </div>
                    <button type="submit" className="btn btn-primary auth-btn">S'inscrire</button>
                </form>
                <div className="auth-footer">
                    Déjà un compte ? <Link to="/login">Se connecter</Link>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
