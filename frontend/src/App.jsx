import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import QuotesPage from './pages/QuotesPage';
import StockPage from './pages/StockPage';
import TasksPage from './pages/TasksPage';
import RegisterPage from './pages/RegisterPage';
import Header from './components/Header';
import Sidebar from './components/Sidebar';

function App() {
    // Mock auth state for now
    const isAuthenticated = true;

    return (
        <Router>
            {isAuthenticated ? (
                <div className="layout">
                    <Sidebar />
                    <div className="main-content">
                        <Header />
                        <Routes>
                            <Route path="/" element={<DashboardPage />} />
                            <Route path="/quotes" element={<QuotesPage />} />
                            <Route path="/stock" element={<StockPage />} />
                            <Route path="/production" element={<TasksPage />} />
                            <Route path="/login" element={<LoginPage />} />
                            <Route path="/register" element={<RegisterPage />} />
                        </Routes>
                    </div>
                </div>
            ) : (
                <Routes>
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="*" element={<LoginPage />} />
                </Routes>
            )}
        </Router>
    );
}

export default App;
