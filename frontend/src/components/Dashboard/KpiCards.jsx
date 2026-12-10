import { Link } from 'react-router-dom';

export function KpiCards({
  loading,
  totalItems,
  totalCategories,
  averagePrice,
  totalUsers,
  isAdmin,
  formatCurrency,
}) {
  return (
    <div className="row g-3 mb-4">
      {/* Card 1: Produtos */}
      <div className="col-12 col-sm-6 col-xl-3">
        <div className="card border-0 shadow-sm rounded-3 h-100">
          <div className="card-body d-flex align-items-center justify-content-between p-4">
            <div>
              <span className="text-muted small fw-semibold text-uppercase d-block mb-1">
                Produtos Ativos
              </span>
              <h3 className="fw-bold mb-0">{loading ? '...' : totalItems}</h3>
              <Link to="/itens" className="small text-success text-decoration-none">
                Ver catálogo <i className="bi bi-arrow-right"></i>
              </Link>
            </div>
            <div className="bg-success-subtle text-success rounded-4 p-3">
              <i className="bi bi-box-seam-fill fs-3"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Card 2: Categorias */}
      <div className="col-12 col-sm-6 col-xl-3">
        <div className="card border-0 shadow-sm rounded-3 h-100">
          <div className="card-body d-flex align-items-center justify-content-between p-4">
            <div>
              <span className="text-muted small fw-semibold text-uppercase d-block mb-1">
                Categorias
              </span>
              <h3 className="fw-bold mb-0">{loading ? '...' : totalCategories}</h3>
              <Link to="/categorias" className="small text-primary text-decoration-none">
                Gerenciar <i className="bi bi-arrow-right"></i>
              </Link>
            </div>
            <div className="bg-primary-subtle text-primary rounded-4 p-3">
              <i className="bi bi-tags-fill fs-3"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Card 3: Preço Médio */}
      <div className="col-12 col-sm-6 col-xl-3">
        <div className="card border-0 shadow-sm rounded-3 h-100">
          <div className="card-body d-flex align-items-center justify-content-between p-4">
            <div>
              <span className="text-muted small fw-semibold text-uppercase d-block mb-1">
                Ticket Médio Catálogo
              </span>
              <h3 className="fw-bold mb-0 text-dark">
                {loading ? '...' : formatCurrency(averagePrice)}
              </h3>
              <span className="small text-muted">Média por produto</span>
            </div>
            <div className="bg-warning-subtle text-warning-emphasis rounded-4 p-3">
              <i className="bi bi-currency-dollar fs-3"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Card 4: Equipe ou Status do Terminal */}
      <div className="col-12 col-sm-6 col-xl-3">
        <div className="card border-0 shadow-sm rounded-3 h-100">
          <div className="card-body d-flex align-items-center justify-content-between p-4">
            {isAdmin ? (
              <>
                <div>
                  <span className="text-muted small fw-semibold text-uppercase d-block mb-1">
                    Equipe Cadastrada
                  </span>
                  <h3 className="fw-bold mb-0">{loading ? '...' : totalUsers}</h3>
                  <Link to="/usuarios" className="small text-dark text-decoration-none">
                    Gerenciar equipe <i className="bi bi-arrow-right"></i>
                  </Link>
                </div>
                <div className="bg-dark text-white rounded-4 p-3">
                  <i className="bi bi-people-fill fs-3"></i>
                </div>
              </>
            ) : (
              <>
                <div>
                  <span className="text-muted small fw-semibold text-uppercase d-block mb-1">
                    Status do Terminal
                  </span>
                  <h4 className="fw-bold text-success mb-0">Operacional</h4>
                  <span className="small text-muted">Pronto para vendas</span>
                </div>
                <div className="bg-success text-white rounded-4 p-3">
                  <i className="bi bi-check-circle-fill fs-3"></i>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
