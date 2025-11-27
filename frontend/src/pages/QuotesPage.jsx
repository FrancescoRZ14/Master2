import React, { useEffect, useState } from 'react';
import { getQuotes } from '../services/api';
import '../styles/Modules.css';

const QuotesPage = () => {
    const [quotes, setQuotes] = useState([]);

    useEffect(() => {
        getQuotes('mock_token').then(data => setQuotes(data));
    }, []);

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Accepted': return 'badge badge-success';
            case 'Rejected': return 'badge badge-danger';
            case 'Sent': return 'badge badge-warning';
            default: return 'badge badge-gray';
        }
    };

    return (
        <div>
            <div className="page-header">
                <h2>Gestion des Devis</h2>
                <button className="btn btn-primary">
                    <span>+</span> Nouveau Devis
                </button>
            </div>

            <div className="table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Client</th>
                            <th>Montant</th>
                            <th>Statut</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {quotes.map(quote => (
                            <tr key={quote._id}>
                                <td>{quote._id.substring(0, 8)}...</td>
                                <td>{quote.client?.name || 'N/A'}</td>
                                <td>{quote.totalAmount} €</td>
                                <td>
                                    <span className={getStatusBadge(quote.status)}>
                                        {quote.status}
                                    </span>
                                </td>
                                <td><button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}>Voir</button></td>
                            </tr>
                        ))}
                        {quotes.length === 0 && (
                            <tr>
                                <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: '#9ca3af' }}>Aucun devis trouvé</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default QuotesPage;
