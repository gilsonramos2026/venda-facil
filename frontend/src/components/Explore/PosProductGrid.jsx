import { useState } from 'react';

function PosProductCard({ item, quantityInCart, onAddToCart, formatCurrency }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onAddToCart(item)}
      onKeyDown={(e) => e.key === 'Enter' && onAddToCart(item)}
      className={`card h-100 rounded-3 shadow-sm overflow-hidden category-card ${
        quantityInCart > 0 ? 'border-success border-2' : 'border-0'
      }`}
      style={{ cursor: 'pointer' }}
    >
      <div className="product-img-wrapper position-relative border-bottom" style={{ aspectRatio: '16 / 10' }}>
        {item.imageUrl && !imgError ? (
          <img
            src={item.imageUrl}
            alt={item.name}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <i className="bi bi-box-seam text-secondary fs-2"></i>
        )}

        <span className="badge bg-dark position-absolute top-0 start-0 m-2 opacity-75">
          {item.categoryName}
        </span>

        {quantityInCart > 0 && (
          <span className="badge rounded-pill bg-success position-absolute top-0 end-0 m-2 fs-6 shadow">
            {quantityInCart}x
          </span>
        )}
      </div>

      <div className="card-body p-3 d-flex flex-column justify-content-between bg-white">
        <h6 className="fw-bold small mb-2 text-truncate" title={item.name}>
          {item.name}
        </h6>
        <div className="d-flex justify-content-between align-items-center">
          <span className="fw-bold text-success">{formatCurrency(item.price)}</span>
          <span className="btn btn-success btn-sm py-0 px-2">
            <i className="bi bi-plus-lg"></i>
          </span>
        </div>
      </div>
    </div>
  );
}

export function PosProductGrid({ items, cart, loading, onAddToCart, formatCurrency }) {
  if (loading) {
    return (
      <div className="text-center py-5 bg-white rounded-3 shadow-sm">
        <div className="spinner-border text-success" role="status"></div>
        <p className="text-muted small mt-2 mb-0">Carregando catálogo do PDV...</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-5 bg-white rounded-3 shadow-sm text-muted">
        <i className="bi bi-search fs-1 d-block mb-2"></i>
        <p className="mb-0">Nenhum produto encontrado para este filtro.</p>
      </div>
    );
  }

  return (
    <div className="row g-3">
      {items.map((item) => {
        const cartItem = cart.find((c) => c.itemId === item.itemId);
        return (
          <div key={item.itemId} className="col-6 col-sm-4 col-xl-3">
            <PosProductCard
              item={item}
              quantityInCart={cartItem?.quantity || 0}
              onAddToCart={onAddToCart}
              formatCurrency={formatCurrency}
            />
          </div>
        );
      })}
    </div>
  );
}
