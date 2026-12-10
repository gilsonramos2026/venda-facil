const AUTH_URL = 'http://localhost:8080/v1/auth';
const STORAGE_KEY = 'venda_facil_auth';

export const login = async (email, password) => {
  const response = await fetch(`${AUTH_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'E-mail ou senha incorretos.');
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  return data;
};

export const logout = () => {
  localStorage.removeItem(STORAGE_KEY);
  window.location.reload();
};

export const getAuthUser = () => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

export const authFetch = async (url, options = {}) => {
  const auth = getAuthUser();
  const headers = new Headers(options.headers || {});

  if (auth?.token) {
    headers.set('Authorization', `Bearer ${auth.token}`);
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    logout();
    throw new Error('Sessão expirada. Faça login novamente.');
  }

  return response;
};

export const checkHasAdmin = async () => {
  const response = await fetch(`${AUTH_URL}/setup-status`);
  if (!response.ok) return true;
  const data = await response.json();
  return data.hasAdmin;
};

export const setupAdmin = async (name, email, password) => {
  const response = await fetch(`${AUTH_URL}/setup-admin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password, role: 'ROLE_ADMIN' }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Erro ao criar administrador inicial.');
  }

  // Já realiza o login automático logo após criar o Admin
  return login(email, password);
};

