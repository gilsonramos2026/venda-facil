import { useState } from 'react';

export function ItemForm({
  categories,
  defaultCategoryId = '',
  editingItem,
  onCancelEdit,
  onSubmitItem,
  submitting,
  onValidationError,
}) {
  const [name, setName] = useState(editingItem?.name || '');
  const [price, setPrice] = useState(editingItem?.price ?? '');
  const [description, setDescription] = useState(editingItem?.description || '');
  const [categoryId, setCategoryId] = useState(
    editingItem?.categoryId || defaultCategoryId || ''
  );
  const [imageUrl, setImageUrl] = useState(editingItem?.imageUrl || '');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(editingItem?.imageUrl || null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    if (selectedFile) {
      setPreview(URL.createObjectURL(selectedFile));
      setImageUrl('');
    } else {
      setPreview(editingItem?.imageUrl || null);
    }
  };

  const handleUrlChange = (e) => {
    const url = e.target.value;
    setImageUrl(url);
    if (!file) {
      setPreview(url.trim() || null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      onValidationError?.('O nome do produto é obrigatório.');
      return;
    }
    if (!categoryId) {
      onValidationError?.('Selecione uma categoria para o produto.');
      return;
    }
    const numericPrice = parseFloat(String(price).replace(',', '.'));
    if (isNaN(numericPrice) || numericPrice <= 0) {
      onValidationError?.('Informe um preço válido maior que zero.');
      return;
    }

    const payload = {
      name: name.trim(),
      price: numericPrice,
      description: description.trim() || null,
      categoryId,
      imageUrl: file ? null : imageUrl.trim() || null,
    };

    const success = await onSubmitItem(payload, file);
    if (success && !editingItem) {
      setName('');
      setPrice('');
      setDescription('');
      setCategoryId(defaultCategoryId || '');
      setImageUrl('');
      setFile(null);
      setPreview(null);
      e.target.reset();
    }
  };

  return (
    <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
      <div className="card-header bg-dark text-white py-3 px-4 d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-2">
          <i
            className={`bi ${
              editingItem ? 'bi-pencil-square text-warning' : 'bi-plus-circle text-success'
            } fs-5`}
          ></i>
          <h6 className="mb-0 fw-semibold">
            {editingItem ? 'Editar Produto' : 'Novo Produto'}
          </h6>
        </div>
        {editingItem && (
          <button
            type="button"
            className="btn btn-outline-light btn-sm"
            onClick={onCancelEdit}
          >
            Cancelar
          </button>
        )}
      </div>

      <div className="card-body p-4 bg-white">
        <form onSubmit={handleSubmit}>
          {/* Nome */}
          <div className="mb-3">
            <label className="form-label fw-semibold small">
              Nome do Produto <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Ex: Coca-Cola 2L, Pão Francês..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Preço e Categoria */}
          <div className="row g-2 mb-3">
            <div className="col-12 col-sm-5">
              <label className="form-label fw-semibold small">
                Preço (R$) <span className="text-danger">*</span>
              </label>
              <div className="input-group">
                <span className="input-group-text bg-light small">R$</span>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  className="form-control"
                  placeholder="0,00"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="col-12 col-sm-7">
              <label className="form-label fw-semibold small">
                Categoria <span className="text-danger">*</span>
              </label>
              <select
                className="form-select"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                required
              >
                <option value="">Selecione...</option>
                {categories.map((cat) => (
                  <option key={cat.categoryId} value={cat.categoryId}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Descrição */}
          <div className="mb-3">
            <label className="form-label fw-semibold small">Descrição</label>
            <textarea
              className="form-control"
              rows="2"
              placeholder="Detalhes opcionais do produto"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            ></textarea>
          </div>

          {/* Imagem Local */}
          <div className="mb-3">
            <label className="form-label fw-semibold small">Imagem Local (Arquivo)</label>
            <input
              type="file"
              className="form-control form-control-sm"
              accept="image/*"
              onChange={handleFileChange}
            />
          </div>

          {/* OU URL Externa */}
          <div className="mb-3">
            <label className="form-label fw-semibold small">Ou URL da Imagem</label>
            <input
              type="url"
              className="form-control form-control-sm"
              placeholder="https://exemplo.com"
              value={imageUrl}
              disabled={!!file}
              onChange={handleUrlChange}
            />
          </div>

          {/* Preview */}
          {preview && (
            <div className="mb-4 text-center p-2 bg-light rounded-3 border">
              <span className="d-block small text-muted mb-1">Pré-visualização</span>
              <img
                src={preview}
                alt="Preview"
                className="rounded-3 bg-white border shadow-sm p-1"
                style={{ width: '72px', height: '72px', objectFit: 'contain' }}
              />
            </div>
          )}

          <button
            type="submit"
            className={`btn ${editingItem ? 'btn-warning' : 'btn-success'} w-100 fw-semibold py-2 d-flex align-items-center justify-content-center gap-2`}
            disabled={submitting}
          >
            {submitting ? (
              <>
                <span className="spinner-border spinner-border-sm"></span>
                <span>Salvando...</span>
              </>
            ) : (
              <>
                <i className="bi bi-check-lg"></i>
                <span>{editingItem ? 'Atualizar Produto' : 'Cadastrar Produto'}</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
