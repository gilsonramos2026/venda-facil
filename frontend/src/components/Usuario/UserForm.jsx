import { useState } from 'react';

export function UserForm({ editingUser, onCancelEdit, onSubmitUser, submitting }) {
  const [name, setName] = useState(editingUser?.name || '');
  const [email, setEmail] = useState(editingUser?.email || '');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState(editingUser?.role || 'ROLE_USER');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name: name.trim(),
      email: email.trim(),
      password: password.trim() || null,
      role,
    };

    const success = await onSubmitUser(payload);
    if (success && !editingUser) {
      setName('');
      setEmail('');
      setPassword('');
      setRole('ROLE_USER');
    }
  };

  return (
    <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
      <div className="card-header bg-dark text-white py-3 px-4 d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-2">
          <i className={`bi ${editingUser ? 'bi-pencil-square text-warning' : 'bi-person-plus-fill text-success'} fs-5`}></i>
          <h6 className="mb-0 fw-semibold">
            {editingUser ? 'Editar Usuário' : 'Novo Usuário'}
          </h6>
        </div>
        {editingUser && (
          <button
            type="button"
            className="btn btn-outline-light btn-sm"
            onClick={onCancelEdit}
          >
            Cancelar
          </button>
        )}
      </div>

      <div className="card-body p-4 bg-white">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold small">
              Nome Completo <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Ex: Maria Oliveira"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold small">
              E-mail de Login <span className="text-danger">*</span>
            </label>
            <input
              type="email"
              className="form-control"
              placeholder="maria@caixafacil.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold small">
              Senha {editingUser ? '(deixe em branco para manter)' : <span className="text-danger">*</span>}
            </label>
            <input
              type="password"
              className="form-control"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required={!editingUser}
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold small">
              Perfil de Acesso <span className="text-danger">*</span>
            </label>
            <select
              className="form-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="ROLE_USER">Operador de Caixa (ROLE_USER)</option>
              <option value="ROLE_ADMIN">Administrador (ROLE_ADMIN)</option>
            </select>
          </div>

          <button
            type="submit"
            className={`btn ${editingUser ? 'btn-warning' : 'btn-success'} w-100 fw-semibold py-2 d-flex align-items-center justify-content-center gap-2`}
            disabled={submitting}
          >
            {submitting ? (
              <>
                <span className="spinner-border spinner-border-sm"></span>
                <span>Salvando...</span>
              </>
            ) : (
              <>
                <i className="bi bi-check-lg"></i>
                <span>{editingUser ? 'Atualizar Usuário' : 'Cadastrar Usuário'}</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
