const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const handleResponse = async (response) => {
  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.detail || 'API request failed');
  }
  return response.json();
};

// --- Products ---
export const fetchProducts = async () => handleResponse(await fetch(`${API_URL}/products`));
export const createProduct = async (data) => handleResponse(await fetch(`${API_URL}/products`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }));
export const updateProduct = async (id, data) => handleResponse(await fetch(`${API_URL}/products/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }));
export const deleteProduct = async (id) => handleResponse(await fetch(`${API_URL}/products/${id}`, { method: 'DELETE' }));

// --- Customers ---
export const fetchCustomers = async () => handleResponse(await fetch(`${API_URL}/customers`));
export const createCustomer = async (data) => handleResponse(await fetch(`${API_URL}/customers`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }));
export const deleteCustomer = async (id) => handleResponse(await fetch(`${API_URL}/customers/${id}`, { method: 'DELETE' }));

// --- Orders ---
export const fetchOrders = async () => handleResponse(await fetch(`${API_URL}/orders`));
export const createOrder = async (data) => handleResponse(await fetch(`${API_URL}/orders`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }));
export const deleteOrder = async (id) => handleResponse(await fetch(`${API_URL}/orders/${id}`, { method: 'DELETE' }));
