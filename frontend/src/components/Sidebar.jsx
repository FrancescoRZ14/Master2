import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Sidebar.css';

const Sidebar = () => {
    const location = useLocation();

    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <Link to="/" className="logo">
                    PrintManager
                </Link>
            </div>
            <nav className="sidebar-nav">
                <ul className="nav-list">
                    <li>
                        <Link to="/" className={`nav-link ${isActive('/')}`}>
                            <span>📊</span> Dashboard
                        </Link>
                    </li>
                    <li>
                        <Link to="/quotes" className={`nav-link ${isActive('/quotes')}`}>
                            <span>📝</span> Devis
                        </Link>
                    </li>
                    <li>
                        <Link to="/orders" className={`nav-link ${isActive('/orders')}`}>
                            <span>📦</span> Commandes
                        </Link>
                    </li>
                    <li>
                        <Link to="/production" className={`nav-link ${isActive('/production')}`}>
                            <span>🏭</span> Production
                        </Link>
                    </li>
                    <li>
                        <Link to="/stock" className={`nav-link ${isActive('/stock')}`}>
                            <span>📦</span> Stock
                        </Link>
                    </li>
                    <li>
                        <Link to="/clients" className={`nav-link ${isActive('/clients')}`}>
                            <span>👥</span> Clients
                        </Link>
                    </li>
                </ul>
            </nav>
        </div>
    );
};

export default Sidebar;
