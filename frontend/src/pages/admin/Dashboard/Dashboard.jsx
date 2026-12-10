import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAuthUser } from '../../../service/AuthService';
import { getAllCategories } from '../../../service/CategoryService';
import { getAllItems } from '../../../service/ItemService';
import { getAllOrders } from '../../../service/OrderService';
import { getAllUsers } from '../../../service/UserService';
import { KpiCards } from '../../../components/Dashboard/KpiCards';
import { CategoryDistribution } from '../../../components/Categoria/CategoryDistribution';
import { RecentProductsTable } from '../../../components/Dashboard/RecentProductsTable';
import { RecentOrdersTable } from '../../../components/Dashboard/RecentOrdersTable';

export function Dashboard() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const authUser = getAuthUser();
  const isAdmin = authUser?.role === 'ROLE_ADMIN';

  const loadDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [itemsData, categoriesData, ordersData, usersData] = await Promise.all([
        getAllItems(),
        getAllCategories(),
        getAllOrders(),
        isAdmin ? getAllUsers() : Promise.resolve([]),
      ]);

      setItems(itemsData);
      setCategories(categoriesData);
      setOrders(ordersData);
      setUsers(usersData);
    } catch (err) {
      setError(err.message || 'Erro ao carregar indicadores do Dashboard.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [itemsData, categoriesData, ordersData, usersData] = await Promise.all([
          getAllItems(),
          getAllCategories(),
          getAllOrders(),
          isAdmin ? getAllUsers() : Promise.resolve([]),
        ]);
        if (active) {
          setItems(itemsData);
          setCategories(categoriesData);
          setOrders(ordersData);
          setUsers(usersData);
        }
      } catch (err) {
        if (active) setError(err.message || 'Erro ao carregar indicadores.');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [isAdmin]);

  const totalItems = items.length;
  const totalCategories = categories.length;
  const totalUsers = users.length;
  const totalRevenue = orders.reduce((acc, ord) => acc + Number(ord.subtotal || 0), 0);

  const formatCurrency = (value) =>
    Number(value || 0).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });

  const categoryStats = categories
    .map((cat) => {
      const count = items.filter((item) => item.categoryId === cat.categoryId).length;
      const percentage = totalItems > 0 ? Math.round((count / totalItems) * 100) : 0;
      return { ...cat, count, percentage };
    })
    .sort((a, b) => b.count - a.count);

  const recentItems = [...items]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return (
    <div className="container-fluid px-4 py-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <div>
          <h4 className="fw-bold mb-0 d-flex align-items-center gap-2">
            <i className="bi bi-speedometer2 text-success"></i>
            <span>Dashboard Geral</span>
          </h4>
          <p className="text-muted small mb-0">
            Olá, <strong>{authUser?.name || 'Operador'}</strong>! Faturamento total registrado:{' '}
            <strong className="text-success">{formatCurrency(totalRevenue)}</strong> ({orders.length} vendas)
          </p>
        </div>

        <div className="d-flex gap-2">
          <Link
            to="/explore"
            className="btn btn-success btn-sm fw-semibold d-flex align-items-center gap-2"
          >
            <i className="bi bi-cash-register"></i>
            <span>Abrir Frente de Caixa</span>
          </Link>

          <button
            type="button"
            className="btn btn-dark btn-sm d-flex align-items-center gap-2"
            onClick={loadDashboardData}
            disabled={loading}
          >
            <i className="bi bi-arrow-clockwise"></i>
            <span>Atualizar</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger shadow-sm" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          {error}
        </div>
      )}

      <KpiCards
        loading={loading}
        totalItems={totalItems}
        totalCategories={totalCategories}
        averagePrice={totalRevenue}
        totalUsers={totalUsers}
        isAdmin={isAdmin}
        formatCurrency={formatCurrency}
      />

      <div className="row g-4">
        <div className="col-12 col-lg-5">
          <CategoryDistribution categoryStats={categoryStats} loading={loading} />
        </div>

        <div className="col-12 col-lg-7">
          <RecentProductsTable
            recentItems={recentItems}
            loading={loading}
            formatCurrency={formatCurrency}
          />
        </div>
      </div>

      <RecentOrdersTable
        orders={orders}
        loading={loading}
        formatCurrency={formatCurrency}
      />
    </div>
  );
}
