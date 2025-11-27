import React from 'react';
import '../styles/DashboardPage.css';

const DashboardPage = () => {
    return (
        <div>
            <div className="dashboard-grid">
                <div className="stat-card">
                    <h3 className="stat-title">Commandes en cours</h3>
                    <p className="stat-value">12</p>
                </div>
                <div className="stat-card">
                    <h3 className="stat-title">Production</h3>
                    <p className="stat-value">5</p>
                </div>
                <div className="stat-card">
                    <h3 className="stat-title">Alertes Stock</h3>
                    <p className="stat-value alert">2</p>
                </div>
                <div className="stat-card">
                    <h3 className="stat-title">Chiffre d'affaires (Mois)</h3>
                    <p className="stat-value">15k €</p>
                </div>
            </div>

            <div className="recent-activity">
                <h2>Activité Récente</h2>
                <div className="activity-list">
                    <div className="activity-item">
                        <div className="activity-icon">📦</div>
                        <div>
                            <strong>Commande #1234</strong> validée par Client A
                        </div>
                    </div>
                    <div className="activity-item">
                        <div className="activity-icon" style={{ backgroundColor: '#fee2e2', color: '#dc2626' }}>⚠️</div>
                        <div>
                            <strong>Stock papier A4</strong> faible (moins de 500 feuilles)
                        </div>
                    </div>
                    <div className="activity-item">
                        <div className="activity-icon" style={{ backgroundColor: '#dbeafe', color: '#2563eb' }}>🏭</div>
                        <div>
                            <strong>Production</strong> terminée pour Commande #1230
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
