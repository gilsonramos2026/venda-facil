import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <div className="container-fluid px-4 py-5 d-flex align-items-center justify-content-center" style={{ minHeight: '75vh' }}>
      <div className="card border-0 shadow-sm rounded-4 text-center p-5" style={{ maxWidth: '480px', width: '100%' }}>
        <div className="mb-3">
          <span className="badge bg-dark text-success fs-1 px-4 py-3 rounded-4 font-monospace shadow-sm">
            404
          </span>
        </div>

        <h4 className="fw-bold mb-2">Página não encontrada</h4>
        <p className="text-muted small mb-4">
          O endereço que você tentou acessar não existe ou foi movido no sistema Venda Fácil.
        </p>

        <Link to="/" className="btn btn-success fw-semibold py-2 px-4 d-inline-flex align-items-center justify-content-center gap-2">
          <i className="bi bi-speedometer2"></i>
          <span>Voltar para o Dashboard</span>
        </Link>
      </div>
    </div>
  );
}
