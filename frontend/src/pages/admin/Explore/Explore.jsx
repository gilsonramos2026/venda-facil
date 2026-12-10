import { useEffect, useState } from 'react';
import { getAllCategories } from '../../../service/CategoryService';
import { getAllItems } from '../../../service/ItemService';
import { createOrder } from '../../../service/OrderService';
import { CategorySelector } from '../../../components/Categoria/CategorySelector';
import { PosProductGrid } from '../../../components/Explore/PosProductGrid';
import { CartPanel } from '../../../components/Explore/CartPanel';
import { ReceiptModal } from '../../../components/Explore/ReceiptModal';

export function Explore() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState([]);
  const [completedSale, setCompletedSale] = useState(null);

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
      } catch (err) {
        if (active) setError(err.message || 'Erro ao carregar catálogo do caixa.');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const formatCurrency = (value) =>
    Number(value || 0).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });

  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.itemId === product.itemId);
      if (existing) {
        return prevCart.map((item) =>
          item.itemId === product.itemId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.itemId === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveItem = (itemId) => {
    setCart((prev) => prev.filter((item) => item.itemId !== itemId));
  };

  const handleClearCart = () => {
    if (window.confirm('Deseja cancelar e limpar todos os itens do cupom atual?')) {
      setCart([]);
    }
  };

  const handleCheckout = async (orderPayload) => {
    setSubmitting(true);
    setError(null);
    try {
      const savedOrder = await createOrder(orderPayload);
      setCompletedSale(savedOrder);
      setCart([]);
      return true;
    } catch (err) {
      setError(err.message || 'Falha ao registrar a venda.');
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const filteredItems = items.filter((item) => {
    const matchesCategory =
      !selectedCategory || item.categoryId === selectedCategory;
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="container-fluid px-4 py-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-3 gap-3">
        <div>
          <h4 className="fw-bold mb-0 d-flex align-items-center gap-2">
            <i className="bi bi-cash-register text-success"></i>
            <span>Frente de Caixa (PDV)</span>
          </h4>
          <p className="text-muted small mb-0">
            Selecione os produtos para montar o pedido e registrar a venda
          </p>
        </div>

        <div className="input-group" style={{ maxWidth: '340px' }}>
          <span className="input-group-text bg-white border-end-0">
            <i className="bi bi-search text-muted"></i>
          </span>
          <input
            type="text"
            className="form-control border-start-0"
            placeholder="Buscar produto por nome..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => setSearchTerm('')}
            >
              <i className="bi bi-x-lg"></i>
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="alert alert-danger alert-dismissible fade show shadow-sm" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          {error}
          <button
            type="button"
            className="btn-close"
            onClick={() => setError(null)}
            aria-label="Close"
          ></button>
        </div>
      )}

      <div className="row g-4">
        <div className="col-12 col-lg-8">
          <CategorySelector
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            totalItems={items.length}
          />

          <PosProductGrid
            items={filteredItems}
            cart={cart}
            loading={loading}
            onAddToCart={handleAddToCart}
            formatCurrency={formatCurrency}
          />
        </div>

        <div className="col-12 col-lg-4">
          <CartPanel
            cart={cart}
            submitting={submitting}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            onCheckout={handleCheckout}
            formatCurrency={formatCurrency}
          />
        </div>
      </div>

      <ReceiptModal
        sale={completedSale}
        onClose={() => setCompletedSale(null)}
        formatCurrency={formatCurrency}
      />
    </div>
  );
}
