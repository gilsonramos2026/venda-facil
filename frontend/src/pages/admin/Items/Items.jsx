import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getAuthUser } from '../../../service/AuthService';
import { getAllCategories } from '../../../service/CategoryService';
import {
  getAllItems,
  createItem,
  updateItem,
  deleteItem,
} from '../../../service/ItemService';
import { ItemForm } from '../../../components/Items/ItemForm';
import { ItemList } from '../../../components/Items/ItemList';

export function Items() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategoryId = searchParams.get('categoryId') || '';

  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [alert, setAlert] = useState(null);

  const authUser = getAuthUser();
  const isAdmin = authUser?.role === 'ROLE_ADMIN';

  const showAlert = useCallback((type, message) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 4500);
  }, []);

  const refreshData = async () => {
    setLoading(true);
    try {
      const [itemsData, categoriesData] = await Promise.all([
        getAllItems(),
        getAllCategories(),
      ]);
      setItems(itemsData);
      setCategories(categoriesData);
    } catch (error) {
      showAlert('danger', error.message || 'Erro ao carregar produtos.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [itemsData, categoriesData] = await Promise.all([
          getAllItems(),
          getAllCategories(),
        ]);
        if (active) {
          setItems(itemsData);
          setCategories(categoriesData);
        }
      } catch (error) {
        if (active) showAlert('danger', error.message || 'Erro ao carregar produtos.');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [showAlert]);

  const handleSaveItem = async (payload, file) => {
    setSubmitting(true);
    try {
      if (editingItem) {
        await updateItem(editingItem.itemId, payload, file);
        showAlert('success', 'Produto atualizado com sucesso!');
        setEditingItem(null);
      } else {
        await createItem(payload, file);
        showAlert('success', 'Produto cadastrado com sucesso!');
      }
      await refreshData();
      return true;
    } catch (error) {
      showAlert('danger', error.message || 'Erro ao salvar produto.');
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteItem = async (itemId, itemName) => {
    if (!window.confirm(`Deseja realmente excluir o produto "${itemName}"?`)) return;

    try {
      await deleteItem(itemId);
      showAlert('success', `Produto "${itemName}" removido!`);
      if (editingItem?.itemId === itemId) setEditingItem(null);
      await refreshData();
    } catch (error) {
      showAlert('danger', error.message || 'Erro ao excluir produto.');
    }
  };

  const handleCategoryFilterChange = (categoryId) => {
    if (categoryId) {
      setSearchParams({ categoryId });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="container-fluid px-4 py-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-2">
        <div>
          <h4 className="fw-bold mb-0 d-flex align-items-center gap-2">
            <i className="bi bi-box-seam-fill text-success"></i>
            <span>Manage Items</span>
          </h4>
          <p className="text-muted small mb-0">
            Cadastre, precifique e organize os produtos do seu catálogo
          </p>
        </div>

        <button
          type="button"
          className="btn btn-dark btn-sm d-flex align-items-center gap-2 align-self-start align-self-md-auto"
          onClick={refreshData}
          disabled={loading}
        >
          <i className="bi bi-arrow-clockwise"></i>
          <span>Atualizar Lista</span>
        </button>
      </div>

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

      <div className="row g-4">
        {isAdmin && (
          <div className="col-12 col-lg-4">
            <ItemForm
              key={`${editingItem?.itemId || 'new'}-${initialCategoryId}`}
              categories={categories}
              defaultCategoryId={initialCategoryId}
              editingItem={editingItem}
              onCancelEdit={() => setEditingItem(null)}
              onSubmitItem={handleSaveItem}
              submitting={submitting}
              onValidationError={(msg) => showAlert('warning', msg)}
            />
          </div>
        )}

        <div className={isAdmin ? 'col-12 col-lg-8' : 'col-12'}>
          <ItemList
            items={items}
            categories={categories}
            selectedCategory={initialCategoryId}
            onCategoryChange={handleCategoryFilterChange}
            loading={loading}
            isAdmin={isAdmin}
            onEdit={setEditingItem}
            onDelete={handleDeleteItem}
          />
        </div>
      </div>
    </div>
  );
}
