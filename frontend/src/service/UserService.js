import { authFetch } from './AuthService';

const API_URL = 'http://localhost:8080/v1/users';

export const getAllUsers = async () => {
  const response = await authFetch(API_URL);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Erro ao buscar usuários');
  }
  return data;
};

export const registerUser = async (userData) => {
  const response = await authFetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Erro ao cadastrar usuário');
  }
  return data;
};

export const updateUser = async (userId, userData) => {
  const response = await authFetch(`${API_URL}/${userId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Erro ao atualizar usuário');
  }
  return data;
};

export const deleteUser = async (userId) => {
  const response = await authFetch(`${API_URL}/${userId}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.message || 'Erro ao excluir usuário');
  }
};
