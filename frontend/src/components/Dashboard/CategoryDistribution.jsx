export function CategoryDistribution({ categoryStats, loading }) {
  return (
    <div className="card border-0 shadow-sm rounded-3 overflow-hidden h-100">
      <div className="card-header bg-dark text-white py-3 px-4 d-flex align-items-center gap-2">
        <i className="bi bi-pie-chart-fill text-success"></i>
        <h6 className="mb-0 fw-semibold">Produtos por Categoria</h6>
      </div>

      <div className="card-body p-4 bg-white">
        {loading ? (
          <div className="text-center py-4">
            <div className="spinner-border text-success spinner-border-sm"></div>
          </div>
        ) : categoryStats.length === 0 ? (
          <p className="text-muted small text-center py-4 mb-0">
            Nenhuma categoria cadastrada ainda.
          </p>
        ) : (
          <div className="d-flex flex-column gap-3">
            {categoryStats.map((cat) => (
              <div key={cat.categoryId}>
                <div className="d-flex justify-content-between align-items-center small mb-1">
                  <span className="fw-semibold d-flex align-items-center gap-2">
                    <span
                      className="rounded-circle d-inline-block"
                      style={{
                        width: '12px',
                        height: '12px',
                        backgroundColor: cat.bgColor || '#198754',
                      }}
                    ></span>
                    {cat.name}
                  </span>
                  <span className="text-muted">
                    {cat.count} {cat.count === 1 ? 'item' : 'itens'} ({cat.percentage}%)
                  </span>
                </div>

                <div className="progress" style={{ height: '8px' }}>
                  <div
                    className="progress-bar"
                    role="progressbar"
                    style={{
                      width: `${cat.percentage}%`,
                      backgroundColor: cat.bgColor || '#198754',
                    }}
                    aria-valuenow={cat.percentage}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
