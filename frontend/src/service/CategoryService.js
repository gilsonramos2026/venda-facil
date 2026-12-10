const API_URL = 'http://localhost:8080/v1/categories';

export const createCategory = async (category, file = null) => {
  try {
    const formData = new FormData();
    
    // Envia os dados da categoria como string JSON na parte 'data'
    formData.append('data', JSON.stringify(category));
    
    // Se o usuário selecionou um arquivo local, anexa na parte 'file'
    if (file) {
      formData.append('file', file);
    }

    // ATENÇÃO: Nunca defina 'Content-Type' manualmente ao usar FormData;
    // o próprio navegador adiciona o 'multipart/form-data' com o boundary correto.
    const response = await fetch(API_URL, {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      // Captura a mensagem limpa enviada pelo seu GlobalExceptionHandler (ex: 409 Conflito)
      throw new Error(data.message || 'Erro ao cadastrar categoria');
    }

    return data;
  } catch (error) {
    console.error('Error creating category:', error);
    throw error;
  }
};

export const getAllCategories = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Erro ao buscar categorias');
  }
  return response.json();
};

export const deleteCategory = async (categoryId) => {
  const response = await fetch(`${API_URL}/${categoryId}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.message || 'Erro ao deletar categoria');
  }
};
