import { useEffect, useState } from 'react';
import { checkHasAdmin, login, setupAdmin } from '../../../service/AuthService';

export function Login({ onLoginSuccess }) {
  const [isSetupMode, setIsSetupMode] = useState(false);
  const [hasAdmin, setHasAdmin] = useState(true);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    (async () => {
      const exists = await checkHasAdmin();
      if (active) {
        setHasAdmin(exists);
        if (!exists) setIsSetupMode(true);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const authData = isSetupMode
        ? await setupAdmin(name.trim(), email.trim(), password)
        : await login(email.trim(), password);

      onLoginSuccess(authData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-dark px-3">
      <div
        className="card border-0 shadow-lg rounded-4 overflow-hidden"
        style={{ maxWidth: '420px', width: '100%' }}
      >
        <div className="bg-success text-white text-center py-4 px-4">
          <div
            className="bg-white text-success rounded-circle d-inline-flex align-items-center justify-content-center mb-2 shadow-sm"
            style={{ width: '56px', height: '56px' }}
          >
            <i className={`bi ${isSetupMode ? 'bi-shield-lock-fill' : 'bi-cart-check-fill'} fs-3`}></i>
          </div>
          <h4 className="fw-bold mb-0">
            {isSetupMode ? 'Criar Administrador' : 'Venda Fácil PDV'}
          </h4>
          <p className="small mb-0 opacity-75">
            {isSetupMode
              ? 'Configure a conta principal de gerenciamento do sistema'
              : 'Entre com suas credenciais para acessar o sistema'}
          </p>
        </div>

        <div className="card-body p-4 bg-white">
          {error && (
            <div
              className="alert alert-danger py-2 small d-flex align-items-center gap-2"
              role="alert"
            >
              <i className="bi bi-exclamation-circle-fill"></i>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {isSetupMode && (
              <div className="mb-3">
                <label className="form-label fw-semibold small">Nome do Administrador</label>
                <div className="input-group">
                  <span className="input-group-text bg-light">
                    <i className="bi bi-person text-muted"></i>
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Seu nome completo"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>
            )}

            <div className="mb-3">
              <label className="form-label fw-semibold small">E-mail</label>
              <div className="input-group">
                <span className="input-group-text bg-light">
                  <i className="bi bi-envelope text-muted"></i>
                </span>
                <input
                  type="email"
                  className="form-control"
                  placeholder="admin@caixafacil.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold small">Senha</label>
              <div className="input-group">
                <span className="input-group-text bg-light">
                  <i className="bi bi-lock text-muted"></i>
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-control"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex={-1}
                >
                  <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-success w-100 fw-semibold py-2 d-flex align-items-center justify-content-center gap-2"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm"></span>
                  <span>{isSetupMode ? 'Criando...' : 'Entrando...'}</span>
                </>
              ) : (
                <>
                  <i className={`bi ${isSetupMode ? 'bi-check-lg' : 'bi-box-arrow-in-right'}`}></i>
                  <span>{isSetupMode ? 'Criar Admin e Entrar' : 'Entrar no Sistema'}</span>
                </>
              )}
            </button>

            {!hasAdmin && (
              <div className="text-center mt-3">
                <button
                  type="button"
                  className="btn btn-link btn-sm text-decoration-none text-success fw-semibold"
                  onClick={() => {
                    setIsSetupMode(!isSetupMode);
                    setError(null);
                  }}
                >
                  {isSetupMode
                    ? 'Já tenho uma conta? Fazer login'
                    : 'Primeiro acesso? Criar conta de Administrador'}
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
