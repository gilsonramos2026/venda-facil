export function ItemCard({ item, isAdmin, onEdit, onDelete }) {
  const formattedPrice = Number(item.price || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  return (
    <div className="card border-0 shadow-sm rounded-3 h-100 overflow-hidden category-card">
      {/* Imagem ou Ícone Padrão */}
      <div
        className="bg-light d-flex align-items-center justify-content-center position-relative border-bottom"
        style={{ height: '130px' }}
      >
        {item.imageUrl ? (
          <img
            src={item.imageUrl}
            alt={item.name}
            className="w-100 h-100"
            style={{ objectFit: 'cover' }}
          />
        ) : (
          <i className="bi bi-box-seam text-secondary fs-1"></i>
        )}

        <span className="badge bg-dark position-absolute top-0 start-0 m-2 shadow-sm">
          {item.categoryName}
        </span>
      </div>

      {/* Corpo */}
      <div className="card-body d-flex flex-column justify-content-between p-3">
        <div>
          <h6 className="fw-bold mb-1 text-truncate" title={item.name}>
            {item.name}
          </h6>
          <p className="text-muted small mb-2">
            {item.description || 'Sem descrição'}
          </p>
        </div>

        <div className="d-flex justify-content-between align-items-center pt-2 border-top">
          <span className="fw-bold text-success fs-6">{formattedPrice}</span>

          {isAdmin && (
            <div className="d-flex gap-1">
              <button
                type="button"
                className="btn btn-outline-primary btn-sm"
                title="Editar produto"
                onClick={() => onEdit(item)}
              >
                <i className="bi bi-pencil"></i>
              </button>
              <button
                type="button"
                className="btn btn-outline-danger btn-sm"
                title="Excluir produto"
                onClick={() => onDelete(item.itemId, item.name)}
              >
                <i className="bi bi-trash"></i>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
