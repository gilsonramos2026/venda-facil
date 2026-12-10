import { authFetch } from './AuthService';

const API_URL = 'http://localhost:8080/v1/orders';

export const createOrder = async (orderPayload) => {
  const response = await authFetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderPayload),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Erro ao registrar a venda.');
  }
  return data;
};

export const getAllOrders = async () => {
  const response = await authFetch(API_URL);
  if (!response.ok) {
    throw new Error('Erro ao buscar histórico de vendas.');
  }
  return response.json();
};

export const getOrderById = async (orderId) => {
  const response = await authFetch(`${API_URL}/${orderId}`);
  if (!response.ok) {
    throw new Error('Erro ao buscar detalhes da venda.');
  }
  return response.json();
};
