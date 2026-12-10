import { useState } from 'react';

export function CartPanel({
  cart,
  submitting,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onCheckout,
  formatCurrency,
}) {
  const [customerName, setCustomerName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('PIX');
  const [amountPaid, setAmountPaid] = useState('');

  const subtotal = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );
  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const numericPaid = parseFloat(String(amountPaid).replace(',', '.')) || 0;
  const change = paymentMethod === 'DINHEIRO' ? Math.max(0, numericPaid - subtotal) : 0;
  const isCashInsufficient =
    paymentMethod === 'DINHEIRO' && numericPaid > 0 && numericPaid < subtotal;

  const handleFinish = async () => {
    if (cart.length === 0 || submitting) return;

    const payload = {
      customerName: customerName.trim() || 'Consumidor Final',
      paymentMethod,
      amountPaid: paymentMethod === 'DINHEIRO' ? numericPaid || subtotal : subtotal,
      items: cart.map((item) => ({
        itemId: item.itemId,
        quantity: item.quantity,
      })),
    };

    const success = await onCheckout(payload);
    if (success) {
      setCustomerName('');
      setAmountPaid('');
    }
  };

  return (
    <div className="card border-0 shadow-sm rounded-3 overflow-hidden sticky-top" style={{ top: '76px' }}>
      <div className="card-header bg-dark text-white py-3 px-4 d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-2">
          <i className="bi bi-cart3 text-success fs-5"></i>
          <h6 className="mb-0 fw-semibold">
            Cupom Atual ({totalItemsCount} {totalItemsCount === 1 ? 'item' : 'itens'})
          </h6>
        </div>

        {cart.length > 0 && (
          <button
            type="button"
            className="btn btn-outline-danger btn-sm py-0 px-2"
            onClick={onClearCart}
            disabled={submitting}
            title="Limpar carrinho"
          >
            <i className="bi bi-trash"></i>
          </button>
        )}
      </div>

      <div className="card-body p-3 bg-white" style={{ maxHeight: '320px', overflowY: 'auto' }}>
        {cart.length === 0 ? (
          <div className="text-center py-5 text-muted">
            <i className="bi bi-basket fs-1 d-block mb-2 opacity-50"></i>
            <p className="small mb-0">Clique nos produtos ao lado para adicionar ao caixa.</p>
          </div>
        ) : (
          <div className="d-flex flex-column gap-2">
            {cart.map((item) => (
              <div
                key={item.itemId}
                className="d-flex align-items-center justify-content-between p-2 rounded-3 bg-light border"
              >
                <div className="me-2" style={{ minWidth: 0 }}>
                  <div className="fw-semibold small text-truncate" title={item.name}>
                    {item.name}
                  </div>
                  <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                    {formatCurrency(item.price)} un.
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2 flex-shrink-0">
                  <div className="btn-group btn-group-sm">
                    <button
                      type="button"
                      className="btn btn-outline-secondary px-2"
                      onClick={() => onUpdateQuantity(item.itemId, item.quantity - 1)}
                      disabled={submitting}
                    >
                      -
                    </button>
                    <span className="btn btn-white bg-white border-secondary-subtle fw-bold px-2 disabled text-dark">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      className="btn btn-outline-secondary px-2"
                      onClick={() => onUpdateQuantity(item.itemId, item.quantity + 1)}
                      disabled={submitting}
                    >
                      +
                    </button>
                  </div>

                  <span className="fw-bold text-dark small text-end" style={{ width: '72px' }}>
                    {formatCurrency(Number(item.price) * item.quantity)}
                  </span>

                  <button
                    type="button"
                    className="btn btn-link text-danger p-0 ms-1"
                    onClick={() => onRemoveItem(item.itemId)}
                    disabled={submitting}
                    title="Remover item"
                  >
                    <i className="bi bi-x-circle-fill"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card-footer bg-light p-3 border-top">
        <div className="mb-2">
          <input
            type="text"
            className="form-control form-control-sm"
            placeholder="Nome do cliente ou CPF na nota (opcional)"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            disabled={submitting}
          />
        </div>

        <div className="mb-3">
          <label className="form-label small fw-semibold text-muted mb-1">
            Forma de Pagamento
          </label>
          <div className="btn-group w-100 btn-group-sm" role="group">
            {[
              { id: 'PIX', label: 'PIX', icon: 'bi-qr-code' },
              { id: 'CARTAO', label: 'Cartão', icon: 'bi-credit-card' },
              { id: 'DINHEIRO', label: 'Dinheiro', icon: 'bi-cash-stack' },
            ].map((method) => (
              <button
                key={method.id}
                type="button"
                disabled={submitting}
                onClick={() => setPaymentMethod(method.id)}
                className={`btn ${
                  paymentMethod === method.id
                    ? 'btn-dark fw-semibold'
                    : 'btn-outline-secondary bg-white'
                }`}
              >
                <i className={`bi ${method.icon} me-1`}></i>
                {method.label}
              </button>
            ))}
          </div>
        </div>

        {paymentMethod === 'DINHEIRO' && cart.length > 0 && (
          <div className="mb-3 p-2 bg-white rounded-3 border">
            <div className="d-flex align-items-center justify-content-between gap-2 mb-1">
              <span className="small fw-semibold">Valor Recebido:</span>
              <div className="input-group input-group-sm" style={{ maxWidth: '130px' }}>
                <span className="input-group-text">R$</span>
                <input
                  type="number"
                  step="0.01"
                  className="form-control text-end"
                  placeholder={subtotal.toFixed(2)}
                  value={amountPaid}
                  onChange={(e) => setAmountPaid(e.target.value)}
                  disabled={submitting}
                />
              </div>
            </div>
            <div className="d-flex justify-content-between small">
              <span className="text-muted">Troco:</span>
              <strong className={isCashInsufficient ? 'text-danger' : 'text-success'}>
                {isCashInsufficient ? 'Valor insuficiente' : formatCurrency(change)}
              </strong>
            </div>
          </div>
        )}

        <div className="d-flex justify-content-between align-items-center mb-3 pt-2 border-top">
          <span className="fw-bold text-uppercase small text-muted">Total a Pagar</span>
          <span className="fw-bold fs-4 text-success">{formatCurrency(subtotal)}</span>
        </div>

        <button
          type="button"
          className="btn btn-success w-100 fw-bold py-2 d-flex align-items-center justify-content-center gap-2 shadow-sm"
          disabled={cart.length === 0 || isCashInsufficient || submitting}
          onClick={handleFinish}
        >
          {submitting ? (
            <>
              <span className="spinner-border spinner-border-sm"></span>
              <span>Registrando Venda...</span>
            </>
          ) : (
            <>
              <i className="bi bi-check2-circle fs-5"></i>
              <span>Finalizar Venda</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
