import { useState } from 'react';

export function UserList({ users, loading, currentUserEmail, onEdit, onDelete }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
      <div className="card-header bg-dark text-white py-3 px-4 d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2">
        <div className="d-flex align-items-center gap-2">
          <i className="bi bi-people-fill text-success"></i>
          <h6 className="mb-0 fw-semibold">
            Usuários Cadastrados ({filteredUsers.length})
          </h6>
        </div>

        <div className="input-group input-group-sm" style={{ maxWidth: '260px' }}>
          <span className="input-group-text bg-secondary text-white border-0">
            <i className="bi bi-search"></i>
          </span>
          <input
            type="text"
            className="form-control bg-secondary text-white border-0"
            placeholder="Buscar nome ou e-mail..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="card-body p-0 bg-white">
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-success" role="status"></div>
            <p className="text-muted small mt-2 mb-0">Carregando usuários...</p>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="text-center py-5 text-muted">
            <i className="bi bi-person-x fs-1 d-block mb-2"></i>
            <p className="mb-0">Nenhum usuário encontrado.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light small text-uppercase text-muted">
                <tr>
                  <th className="ps-4">Usuário</th>
                  <th>Perfil</th>
                  <th className="text-end pe-4">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => {
                  const isAdmin = user.role === 'ROLE_ADMIN';
                  const isSelf = user.email === currentUserEmail;

                  return (
                    <tr key={user.userId}>
                      <td className="ps-4">
                        <div className="fw-semibold">{user.name}</div>
                        <div className="text-muted small">{user.email}</div>
                      </td>
                      <td>
                        <span
                          className={`badge ${
                            isAdmin ? 'bg-dark text-warning' : 'bg-success-subtle text-success border border-success-subtle'
                          }`}
                        >
                          {isAdmin ? 'Administrador' : 'Operador de Caixa'}
                        </span>
                      </td>
                      <td className="text-end pe-4">
                        <div className="d-inline-flex gap-2">
                          <button
                            type="button"
                            className="btn btn-outline-primary btn-sm"
                            title="Editar usuário"
                            onClick={() => onEdit(user)}
                          >
                            <i className="bi bi-pencil"></i>
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline-danger btn-sm"
                            title={isSelf ? 'Você não pode excluir sua própria conta' : 'Excluir usuário'}
                            disabled={isSelf}
                            onClick={() => onDelete(user.userId, user.name)}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
