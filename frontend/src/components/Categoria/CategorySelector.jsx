export function CategorySelector({ categories, selectedCategory, onSelectCategory, totalItems }) {
  return (
    <div className="d-flex gap-2 overflow-auto pb-2 mb-3">
      {/* Botão Todas */}
      <button
        type="button"
        onClick={() => onSelectCategory('')}
        className={`btn btn-sm rounded-3 px-3 py-2 d-flex align-items-center gap-2 flex-shrink-0 border ${
          selectedCategory === ''
            ? 'btn-dark fw-semibold shadow-sm'
            : 'btn-white bg-white text-dark'
        }`}
      >
        <i className="bi bi-grid-fill text-success"></i>
        <span>Todas ({totalItems})</span>
      </button>

      {/* Botões por Categoria */}
      {categories.map((cat) => {
        const isSelected = selectedCategory === cat.categoryId;
        return (
          <button
            key={cat.categoryId}
            type="button"
            onClick={() => onSelectCategory(cat.categoryId)}
            className={`btn btn-sm rounded-3 px-3 py-2 d-flex align-items-center gap-2 flex-shrink-0 border ${
              isSelected ? 'fw-semibold text-white shadow-sm' : 'bg-white text-dark'
            }`}
            style={
              isSelected
                ? { backgroundColor: cat.bgColor || '#198754', borderColor: cat.bgColor || '#198754' }
                : undefined
            }
          >
            <span
              className="rounded-circle d-inline-block"
              style={{
                width: '10px',
                height: '10px',
                backgroundColor: isSelected ? '#ffffff' : cat.bgColor || '#198754',
              }}
            ></span>
            <span>{cat.name}</span>
          </button>
        );
      })}
    </div>
  );
}
