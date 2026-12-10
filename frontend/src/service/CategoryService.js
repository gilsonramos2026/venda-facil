import { authFetch } from './AuthService';

const API_URL = 'http://localhost:8080/v1/categories';

export const createCategory = async (category, file = null) => {
  try {
    const formData = new FormData();
    formData.append('data', JSON.stringify(category));

    if (file) {
      formData.append('file', file);
    }

    const response = await authFetch(API_URL, {
      method: 'POST',
      body: formData,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.message || 'Erro ao cadastrar categoria');
    }

    return data;
  } catch (error) {
    console.error('Error creating category:', error);
    throw error;
  }
};

export const getAllCategories = async () => {
  const response = await authFetch(API_URL);
  if (!response.ok) {
    throw new Error('Erro ao buscar categorias');
  }
  return response.json();
};

export const deleteCategory = async (categoryId) => {
  const response = await authFetch(`${API_URL}/${categoryId}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.message || 'Erro ao deletar categoria');
  }
};
