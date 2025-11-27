import React, { useEffect, useState } from 'react';
import { getStock } from '../services/api';
import '../styles/Modules.css';

const StockPage = () => {
    const [stock, setStock] = useState([]);

    useEffect(() => {
        getStock('mock_token').then(data => setStock(data));
    }, []);

    return (
        <div>
            <div className="page-header">
                <h2>Gestion des Stocks</h2>
                <button className="btn btn-primary">
                    <span>+</span> Ajouter Article
                </button>
            </div>

            <div className="table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Article</th>
                            <th>Quantité</th>
                            <th>Unité</th>
                            <th>Seuil Alerte</th>
                            <th>Statut</th>
                        </tr>
                    </thead>
                    <tbody>
                        {stock.map(item => (
                            <tr key={item._id}>
                                <td>{item.name}</td>
                                <td>{item.quantity}</td>
                                <td>{item.unit}</td>
                                <td>{item.minThreshold}</td>
                                <td>
                                    {item.quantity <= item.minThreshold ? (
                                        <span className="badge badge-danger">⚠️ Bas</span>
                                    ) : (
                                        <span className="badge badge-success">OK</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                        {stock.length === 0 && (
                            <tr>
                                <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: '#9ca3af' }}>Stock vide</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default StockPage;
