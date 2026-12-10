import { Link } from 'react-router-dom';

export function RecentProductsTable({ recentItems, loading, formatCurrency }) {
  return (
    <div className="card border-0 shadow-sm rounded-3 overflow-hidden h-100">
      <div className="card-header bg-dark text-white py-3 px-4 d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-2">
          <i className="bi bi-clock-history text-success"></i>
          <h6 className="mb-0 fw-semibold">Últimos Produtos Cadastrados</h6>
        </div>
        <Link to="/itens" className="btn btn-outline-light btn-sm">
          Ver todos
        </Link>
      </div>

      <div className="card-body p-0 bg-white">
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-success spinner-border-sm"></div>
          </div>
        ) : recentItems.length === 0 ? (
          <p className="text-muted small text-center py-5 mb-0">
            Nenhum produto cadastrado ainda.
          </p>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light small text-uppercase text-muted">
                <tr>
                  <th className="ps-4">Produto</th>
                  <th>Categoria</th>
                  <th className="text-end pe-4">Preço</th>
                </tr>
              </thead>
              <tbody>
                {recentItems.map((item) => (
                  <tr key={item.itemId}>
                    <td className="ps-4">
                      <div className="d-flex align-items-center gap-2">
                        {item.imageUrl ? (
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="rounded border bg-light"
                            style={{ width: '36px', height: '36px', objectFit: 'contain' }}
                          />
                        ) : (
                          <div
                            className="rounded border bg-light d-flex align-items-center justify-content-center text-secondary"
                            style={{ width: '36px', height: '36px' }}
                          >
                            <i className="bi bi-box-seam small"></i>
                          </div>
                        )}
                        <span className="fw-semibold">{item.name}</span>
                      </div>
                    </td>
                    <td>
                      <span className="badge bg-light text-dark border">
                        {item.categoryName}
                      </span>
                    </td>
                    <td className="text-end pe-4 fw-bold text-success">
                      {formatCurrency(item.price)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
