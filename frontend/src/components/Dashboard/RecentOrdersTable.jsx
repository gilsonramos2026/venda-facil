export function RecentOrdersTable({ orders, loading, formatCurrency }) {
  const recentOrders = orders.slice(0, 6);

  return (
    <div className="card border-0 shadow-sm rounded-3 overflow-hidden mt-4">
      <div className="card-header bg-dark text-white py-3 px-4 d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-2">
          <i className="bi bi-receipt text-success"></i>
          <h6 className="mb-0 fw-semibold">Últimas Vendas Realizadas ({orders.length})</h6>
        </div>
      </div>

      <div className="card-body p-0 bg-white">
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-success spinner-border-sm"></div>
          </div>
        ) : recentOrders.length === 0 ? (
          <p className="text-muted small text-center py-5 mb-0">
            Nenhuma venda registrada ainda. Abra o PDV para realizar a primeira venda!
          </p>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light small text-uppercase text-muted">
                <tr>
                  <th className="ps-4">Pedido</th>
                  <th>Cliente</th>
                  <th>Operador</th>
                  <th>Pagamento</th>
                  <th>Data/Hora</th>
                  <th className="text-end pe-4">Total</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => {
                  const date = new Date(order.createdAt);
                  return (
                    <tr key={order.orderId}>
                      <td className="ps-4 font-monospace small fw-semibold">
                        #{order.orderId.slice(0, 8).toUpperCase()}
                      </td>
                      <td className="small">{order.customerName}</td>
                      <td className="small text-muted">{order.operatorName}</td>
                      <td>
                        <span className="badge bg-light text-dark border">
                          {order.paymentMethod}
                        </span>
                      </td>
                      <td className="small text-muted">
                        {date.toLocaleDateString('pt-BR')}{' '}
                        {date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                      </td>
                      <td className="text-end pe-4 fw-bold text-success">
                        {formatCurrency(order.subtotal)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
