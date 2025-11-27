const API_URL = 'http://localhost:5000/api';

export const login = async (email, password) => {
    const response = await fetch(`${API_URL}/users/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
    });
    return response.json();
};

export const register = async (name, email, password, role) => {
    const response = await fetch(`${API_URL}/users`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password, role }),
    });
    return response.json();
};

export const getOrders = async (token) => {
    const response = await fetch(`${API_URL}/orders`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.json();
};

export const getClients = async (token) => {
    const response = await fetch(`${API_URL}/clients`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.json();
};

export const getQuotes = async (token) => {
    const response = await fetch(`${API_URL}/quotes`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.json();
};

export const getStock = async (token) => {
    const response = await fetch(`${API_URL}/stock`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.json();
};

export const getTasks = async (token) => {
    const response = await fetch(`${API_URL}/tasks`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    return response.json();
};
