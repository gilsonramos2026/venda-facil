import { useState } from "react";

export function CategoryForm({ onSubmitCategory, submitting, onValidationError }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [bgColor, setBgColor] = useState('#198754');
  const [imageUrl, setImageUrl] = useState('');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const isValidHexColor = (color) => /^#[0-9A-Fa-f]{6}$/.test(color);
  const safeHexColor = isValidHexColor(bgColor) ? bgColor : '#198754';

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    if (selectedFile) {
      setPreview(URL.createObjectURL(selectedFile));
      setImageUrl('');
    } else {
      setPreview(null);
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
      onValidationError?.('O nome da categoria é obrigatório.');
      return;
    }

    const payload = {
      name: name.trim(),
      description: description.trim() || null,
      bgColor: safeHexColor,
      imageUrl: file ? null : imageUrl.trim() || null,
    };

    const success = await onSubmitCategory(payload, file);
    if (success) {
      setName('');
      setDescription('');
      setBgColor('#198754');
      setImageUrl('');
      setFile(null);
      setPreview(null);
      e.target.reset();
    }
  };

  return (
    <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
      <div className="card-header bg-dark text-white py-3 px-4 d-flex align-items-center gap-2">
        <i className="bi bi-plus-circle text-success fs-5"></i>
        <h6 className="mb-0 fw-semibold">Nova Categoria</h6>
      </div>

      <div className="card-body p-4 bg-white">
        <form onSubmit={handleSubmit}>
          {/* Nome */}
          <div className="mb-3">
            <label className="form-label fw-semibold small">
              Nome da Categoria <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Ex: Bebidas, Açougue, Padaria..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Descrição */}
          <div className="mb-3">
            <label className="form-label fw-semibold small">Descrição</label>
            <textarea
              className="form-control"
              rows="2"
              placeholder="Descrição opcional da categoria"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            ></textarea>
          </div>

          {/* Cor de Fundo */}
          <div className="mb-3">
            <label className="form-label fw-semibold small">
              Cor do Card <span className="text-danger">*</span>
            </label>
            <div className="d-flex align-items-center gap-2">
              <input
                type="color"
                className="form-control form-control-color"
                style={{ width: '52px', height: '38px', cursor: 'pointer' }}
                value={safeHexColor}
                onChange={(e) => setBgColor(e.target.value)}
              />
              <input
                type="text"
                className="form-control font-monospace"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                maxLength={7}
              />
            </div>
          </div>

          {/* Upload Local */}
          <div className="mb-3">
            <label className="form-label fw-semibold small">
              Imagem Local (Arquivo)
            </label>
            <input
              type="file"
              className="form-control form-control-sm"
              accept="image/*"
              onChange={handleFileChange}
            />
          </div>

          {/* OU URL Externa */}
          <div className="mb-3">
            <label className="form-label fw-semibold small">
              Ou URL da Imagem
            </label>
            <input
              type="url"
              className="form-control form-control-sm"
              placeholder="https://exemplo.com"
              value={imageUrl}
              disabled={!!file}
              onChange={handleUrlChange}
            />
            {file && (
              <div className="form-text text-success small">
                Arquivo local selecionado (URL desabilitada).
              </div>
            )}
          </div>

          {/* Pré-visualização ao vivo */}
          <div className="mb-4">
            <span className="d-block small fw-semibold text-muted mb-2">
              Pré-visualização do Card:
            </span>
            <div className="border rounded-3 overflow-hidden shadow-sm">
              <div
                className="d-flex align-items-center justify-content-center"
                style={{ backgroundColor: safeHexColor, height: '75px' }}
              >
                {preview ? (
                  <img
                    src={preview}
                    alt="Preview"
                    className="rounded-circle bg-white border border-2 border-white shadow-sm"
                    style={{ width: '54px', height: '54px', objectFit: 'cover' }}
                  />
                ) : (
                  <div
                    className="rounded-circle bg-white d-flex align-items-center justify-content-center text-dark shadow-sm"
                    style={{ width: '54px', height: '54px' }}
                  >
                    <i className="bi bi-tag-fill fs-5"></i>
                  </div>
                )}
              </div>
              <div className="p-2 text-center bg-light">
                <strong className="small d-block text-truncate">
                  {name.trim() || 'Nome da Categoria'}
                </strong>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-success w-100 fw-semibold py-2 d-flex align-items-center justify-content-center gap-2"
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
                <span>Salvar Categoria</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
