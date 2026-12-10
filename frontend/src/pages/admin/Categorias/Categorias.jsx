import { useCallback, useEffect, useState } from 'react';
import {
  createCategory,
  getAllCategories,
  deleteCategory,
} from '../../../service/CategoryService';
import { CategoryList } from "../../../components/categoria/CategoryList";
import { CategoryForm } from "../../../components/categoria/CategoryForm";
export function Categorias() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [alert, setAlert] = useState(null);

  const showAlert = useCallback((type, message) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 4500);
  }, []);

  const refreshCategories = async () => {
    setLoading(true);
    try {
      const data = await getAllCategories();
      setCategories(data);
    } catch {
      showAlert(
        'danger',
        'Erro ao carregar categorias. Verifique se o backend está rodando e com CORS liberado.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;

    (async () => {
      try {
        const data = await getAllCategories();
        if (active) setCategories(data);
      } catch {
        if (active) {
          showAlert(
            'danger',
            'Erro ao carregar categorias. Verifique se o backend está rodando e com CORS liberado.'
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [showAlert]);

  const handleCreateCategory = async (payload, file) => {
    setSubmitting(true);
    try {
      await createCategory(payload, file);
      showAlert('success', 'Categoria cadastrada com sucesso!');
      await refreshCategories();
      return true;
    } catch (error) {
      showAlert('danger', error.message || 'Erro ao cadastrar categoria.');
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteCategory = async (categoryId, categoryName) => {
    if (!window.confirm(`Deseja realmente excluir a categoria "${categoryName}"?`)) {
      return;
    }

    try {
      await deleteCategory(categoryId);
      showAlert('success', `Categoria "${categoryName}" removida!`);
      await refreshCategories();
    } catch (error) {
      showAlert('danger', error.message || 'Erro ao excluir categoria.');
    }
  };

  return (
    <div className="container-fluid px-4 py-4">
      {/* Cabeçalho */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-2">
        <div>
          <h4 className="fw-bold mb-0 d-flex align-items-center gap-2">
            <i className="bi bi-tags-fill text-success"></i>
            <span>Manage Categories</span>
          </h4>
          <p className="text-muted small mb-0">
            Cadastre e organize as categorias exibidas na frente de caixa
          </p>
        </div>

        <button
          type="button"
          className="btn btn-dark btn-sm d-flex align-items-center gap-2 align-self-start align-self-md-auto"
          onClick={refreshCategories}
          disabled={loading}
        >
          <i className="bi bi-arrow-clockwise"></i>
          <span>Atualizar Lista</span>
        </button>
      </div>

      {/* Alerta */}
      {alert && (
        <div
          className={`alert alert-${alert.type} alert-dismissible fade show shadow-sm`}
          role="alert"
        >
          <i
            className={`bi ${
              alert.type === 'success'
                ? 'bi-check-circle-fill'
                : 'bi-exclamation-triangle-fill'
            } me-2`}
          ></i>
          {alert.message}
          <button
            type="button"
            className="btn-close"
            onClick={() => setAlert(null)}
            aria-label="Close"
          ></button>
        </div>
      )}

      {/* Grade Principal */}
      <div className="row g-4">
        <div className="col-12 col-lg-4">
          <CategoryForm
            onSubmitCategory={handleCreateCategory}
            submitting={submitting}
            onValidationError={(msg) => showAlert('warning', msg)}
          />
        </div>

        <div className="col-12 col-lg-8">
          <CategoryList
            categories={categories}
            loading={loading}
            onDelete={handleDeleteCategory}
          />
        </div>
      </div>
    </div>
  );
}
