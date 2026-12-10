import { authFetch } from './AuthService';

const API_URL = 'http://localhost:8080/v1/items';

export const getAllItems = async (categoryId = '') => {
  const url = categoryId ? `${API_URL}?categoryId=${categoryId}` : API_URL;
  const response = await authFetch(url);
  if (!response.ok) {
    throw new Error('Erro ao buscar itens');
  }
  return response.json();
};

export const createItem = async (itemData, file = null) => {
  const formData = new FormData();
  formData.append('data', JSON.stringify(itemData));

  if (file) {
    formData.append('file', file);
  }

  const response = await authFetch(API_URL, {
    method: 'POST',
    body: formData,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Erro ao cadastrar item');
  }
  return data;
};

export const updateItem = async (itemId, itemData, file = null) => {
  const formData = new FormData();
  formData.append('data', JSON.stringify(itemData));

  if (file) {
    formData.append('file', file);
  }

  const response = await authFetch(`${API_URL}/${itemId}`, {
    method: 'PUT',
    body: formData,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Erro ao atualizar item');
  }
  return data;
};

export const deleteItem = async (itemId) => {
  const response = await authFetch(`${API_URL}/${itemId}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.message || 'Erro ao excluir item');
  }
};
