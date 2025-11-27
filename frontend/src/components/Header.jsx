import React from 'react';
import '../styles/Header.css';

const Header = () => {
    return (
        <header className="header">
            <h2 className="header-title">Tableau de Bord</h2>
            <div className="header-actions">
                <div className="user-info">
                    <div className="avatar">U</div>
                    <span>Utilisateur</span>
                </div>
                <button className="btn btn-secondary">Déconnexion</button>
            </div>
        </header>
    );
};

export default Header;
