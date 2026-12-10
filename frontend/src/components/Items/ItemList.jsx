import { useState } from 'react';
import { ItemCard } from './ItemCard';

export function ItemList({ items, categories, loading, isAdmin, onEdit, onDelete }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const filteredItems = items.filter((item) => {
    const matchesName = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || item.categoryId === selectedCategory;
    return matchesName && matchesCategory;
  });

  return (
    <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
      <div className="card-header bg-dark text-white py-3 px-4 d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2">
        <div className="d-flex align-items-center gap-2">
          <i className="bi bi-box-seam-fill text-success"></i>
          <h6 className="mb-0 fw-semibold">
            Produtos Cadastrados ({filteredItems.length})
          </h6>
        </div>

        {/* Filtros */}
        <div className="d-flex flex-column flex-sm-row gap-2">
          <select
            className="form-select form-select-sm bg-secondary text-white border-0"
            style={{ maxWidth: '180px' }}
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">Todas as categorias</option>
            {categories.map((cat) => (
              <option key={cat.categoryId} value={cat.categoryId}>
                {cat.name}
              </option>
            ))}
          </select>

          <div className="input-group input-group-sm" style={{ maxWidth: '220px' }}>
            <span className="input-group-text bg-secondary text-white border-0">
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              className="form-control bg-secondary text-white border-0"
              placeholder="Buscar produto..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="card-body p-4 bg-white">
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-success" role="status"></div>
            <p className="text-muted small mt-2 mb-0">Carregando produtos...</p>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-5 text-muted">
            <i className="bi bi-box2 fs-1 d-block mb-2"></i>
            <p className="mb-0">Nenhum produto encontrado.</p>
          </div>
        ) : (
          <div className="row g-3">
            {filteredItems.map((item) => (
              <div key={item.itemId} className="col-12 col-sm-6 col-xl-4">
                <ItemCard
                  item={item}
                  isAdmin={isAdmin}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
