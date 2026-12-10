export function ReceiptModal({ sale, onClose, formatCurrency }) {
  if (!sale) return null;

  const saleDate = sale.createdAt ? new Date(sale.createdAt) : new Date();

  return (
    <div
      className="modal d-block"
      tabIndex="-1"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
          <div className="modal-header bg-success text-white border-0">
            <h6 className="modal-title fw-bold d-flex align-items-center gap-2">
              <i className="bi bi-receipt-cutoff fs-5"></i>
              <span>Venda Registrada!</span>
            </h6>
            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={onClose}
            ></button>
          </div>

          <div className="modal-body p-4 font-monospace small bg-light">
            <div className="text-center border-bottom pb-3 mb-3">
              <strong className="fs-6 d-block">VENDA FÁCIL PDV</strong>
              <span className="text-muted">Pedido #{sale.orderId?.slice(0, 8).toUpperCase()}</span>
              <div className="mt-1">
                {saleDate.toLocaleDateString('pt-BR')} às{' '}
                {saleDate.toLocaleTimeString('pt-BR')}
              </div>
              <div>Operador: {sale.operatorName}</div>
              <div>Cliente: {sale.customerName}</div>
            </div>

            <div className="border-bottom pb-2 mb-2">
              {sale.items?.map((item, idx) => (
                <div key={`${item.itemId}-${idx}`} className="d-flex justify-content-between mb-1">
                  <span>
                    {item.quantity}x {item.itemName}
                  </span>
                  <span>{formatCurrency(item.totalPrice)}</span>
                </div>
              ))}
            </div>

            <div className="d-flex justify-content-between fw-bold fs-6 mt-2">
              <span>TOTAL:</span>
              <span>{formatCurrency(sale.subtotal)}</span>
            </div>
            <div className="d-flex justify-content-between text-muted">
              <span>Pagamento ({sale.paymentMethod}):</span>
              <span>{formatCurrency(sale.amountPaid)}</span>
            </div>
            {sale.paymentMethod === 'DINHEIRO' && (
              <div className="d-flex justify-content-between text-success fw-bold">
                <span>Troco:</span>
                <span>{formatCurrency(sale.changeAmount)}</span>
              </div>
            )}
          </div>

          <div className="modal-footer bg-white border-0 d-flex justify-content-between">
            <button
              type="button"
              className="btn btn-outline-dark btn-sm d-flex align-items-center gap-2"
              onClick={() => window.print()}
            >
              <i className="bi bi-printer"></i>
              <span>Imprimir Cupom</span>
            </button>

            <button
              type="button"
              className="btn btn-success btn-sm fw-semibold px-4"
              onClick={onClose}
            >
              Nova Venda
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
