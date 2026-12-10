import { useCallback, useEffect, useState } from 'react';
import { getAuthUser } from '../../../service/AuthService';
import {
  getAllUsers,
  registerUser,
  updateUser,
  deleteUser,
} from '../../../service/UserService';
import { UserForm } from '../../../components/Usuario/UserForm';
import { UserList } from '../../../components/Usuario/UserList';

export function Usuarios() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [alert, setAlert] = useState(null);

  const authUser = getAuthUser();

  const showAlert = useCallback((type, message) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 4500);
  }, []);

  const refreshUsers = async () => {
    setLoading(true);
    try {
      const data = await getAllUsers();
      setUsers(data);
    } catch (error) {
      showAlert('danger', error.message || 'Erro ao carregar usuários.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const data = await getAllUsers();
        if (active) setUsers(data);
      } catch (error) {
        if (active) showAlert('danger', error.message || 'Erro ao carregar usuários.');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [showAlert]);

  const handleSaveUser = async (payload) => {
    setSubmitting(true);
    try {
      if (editingUser) {
        await updateUser(editingUser.userId, payload);
        showAlert('success', 'Usuário atualizado com sucesso!');
        setEditingUser(null);
      } else {
        await registerUser(payload);
        showAlert('success', 'Usuário cadastrado com sucesso!');
      }
      await refreshUsers();
      return true;
    } catch (error) {
      showAlert('danger', error.message || 'Erro ao salvar usuário.');
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteUser = async (userId, userName) => {
    if (!window.confirm(`Deseja realmente excluir o usuário "${userName}"?`)) return;

    try {
      await deleteUser(userId);
      showAlert('success', `Usuário "${userName}" removido!`);
      if (editingUser?.userId === userId) setEditingUser(null);
      await refreshUsers();
    } catch (error) {
      showAlert('danger', error.message || 'Erro ao excluir usuário.');
    }
  };

  return (
    <div className="container-fluid px-4 py-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-2">
        <div>
          <h4 className="fw-bold mb-0 d-flex align-items-center gap-2">
            <i className="bi bi-people-fill text-success"></i>
            <span>Manage Users</span>
          </h4>
          <p className="text-muted small mb-0">
            Cadastre e gerencie os administradores e operadores de caixa
          </p>
        </div>

        <button
          type="button"
          className="btn btn-dark btn-sm d-flex align-items-center gap-2 align-self-start align-self-md-auto"
          onClick={refreshUsers}
          disabled={loading}
        >
          <i className="bi bi-arrow-clockwise"></i>
          <span>Atualizar Lista</span>
        </button>
      </div>

      {alert && (
        <div
          className={`alert alert-${alert.type} alert-dismissible fade show shadow-sm`}
          role="alert"
        >
          <i
            className={`bi ${
              alert.type === 'success'
                ? 'bi-check-circle-fill'
                : 'bi-exclamation-triangle-fill'
            } me-2`}
          ></i>
          {alert.message}
          <button
            type="button"
            className="btn-close"
            onClick={() => setAlert(null)}
            aria-label="Close"
          ></button>
        </div>
      )}

      <div className="row g-4">
        <div className="col-12 col-lg-4">
          <UserForm
            key={editingUser?.userId || 'new'}
            editingUser={editingUser}
            onCancelEdit={() => setEditingUser(null)}
            onSubmitUser={handleSaveUser}
            submitting={submitting}
          />
        </div>

        <div className="col-12 col-lg-8">
          <UserList
            users={users}
            loading={loading}
            currentUserEmail={authUser?.email}
            onEdit={setEditingUser}
            onDelete={handleDeleteUser}
          />
        </div>
      </div>
    </div>
  );
}
