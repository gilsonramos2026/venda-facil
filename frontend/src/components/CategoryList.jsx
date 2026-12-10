import { useState } from 'react';
import { CategoryCard } from './CategoryCard';

export function CategoryList({ categories, loading, onDelete }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
      <div className="card-header bg-dark text-white py-3 px-4 d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2">
        <div className="d-flex align-items-center gap-2">
          <i className="bi bi-grid-fill text-success"></i>
          <h6 className="mb-0 fw-semibold">
            Categorias Cadastradas ({filteredCategories.length})
          </h6>
        </div>

        {/* Barra de busca rápida */}
        <div className="input-group input-group-sm" style={{ maxWidth: '260px' }}>
          <span className="input-group-text bg-secondary text-white border-0">
            <i className="bi bi-search"></i>
          </span>
          <input
            type="text"
            className="form-control bg-secondary text-white border-0"
            placeholder="Filtrar por nome..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="card-body p-4 bg-white">
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-success" role="status"></div>
            <p className="text-muted small mt-2 mb-0">Carregando categorias...</p>
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="text-center py-5 text-muted">
            <i className="bi bi-inbox fs-1 d-block mb-2"></i>
            <p className="mb-0">Nenhuma categoria encontrada.</p>
          </div>
        ) : (
          <div className="row g-3">
            {filteredCategories.map((cat) => (
              <div key={cat.categoryId} className="col-12 col-sm-6 col-xl-4">
                <CategoryCard category={cat} onDelete={onDelete} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
