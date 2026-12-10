import { Link } from 'react-router-dom';

export function CategoryCard({ category, onDelete }) {
  const count = category.itemCount ?? 0;

  return (
    <div className="card border-0 shadow-sm rounded-3 h-100 overflow-hidden category-card">
      {/* Banner colorido com foto e contagem de produtos */}
      <div
        className="d-flex align-items-center justify-content-center position-relative"
        style={{
          backgroundColor: category.bgColor || '#212529',
          height: '90px',
        }}
      >
        {category.imageUrl ? (
          <img
            src={category.imageUrl}
            alt={category.name}
            className="rounded-circle bg-white border border-3 border-white shadow-sm"
            style={{
              width: '64px',
              height: '64px',
              objectFit: 'cover',
            }}
          />
        ) : (
          <div
            className="rounded-circle bg-white d-flex align-items-center justify-content-center text-dark shadow-sm"
            style={{ width: '64px', height: '64px' }}
          >
            <i className="bi bi-tag-fill fs-4"></i>
          </div>
        )}

        <span className="badge bg-dark position-absolute top-0 end-0 m-2 shadow-sm">
          {count} {count === 1 ? 'item' : 'itens'}
        </span>
      </div>

      {/* Conteúdo do Card */}
      <div className="card-body d-flex flex-column justify-content-between p-3">
        <div>
          <h6 className="fw-bold mb-1 text-truncate" title={category.name}>
            {category.name}
          </h6>
          <p className="text-muted small mb-3">
            {category.description || 'Sem descrição'}
          </p>
        </div>

        <div className="d-flex justify-content-between align-items-center pt-2 border-top">
          <Link
            to={`/itens?categoryId=${category.categoryId}`}
            className="btn btn-outline-success btn-sm d-flex align-items-center gap-1"
          >
            <i className="bi bi-box-seam"></i>
            <span>Ver itens</span>
          </Link>

          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            title="Excluir categoria"
            onClick={() => onDelete(category.categoryId, category.name)}
          >
            <i className="bi bi-trash"></i>
          </button>
        </div>
      </div>
    </div>
  );
}
