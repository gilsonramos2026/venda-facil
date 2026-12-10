
export function MenuBar({ activePage = 'dashboard', onNavigate }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'bi-speedometer2' },
    { id: 'explore', label: 'Explore', icon: 'bi-compass' },
    { id: 'items', label: 'Items', icon: 'bi-box-seam' },
    { id: 'categories', label: 'Categorias', icon: 'bi-tags' },
    { id: 'users', label: 'Usuários', icon: 'bi-people' },
  ];

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm sticky-top">
      <div className="container-fluid px-4">
        {/* Logo / Marca */}
        <a
          className="navbar-brand fw-bold d-flex align-items-center gap-2"
          href="#dashboard"
          onClick={(e) => {
            e.preventDefault();
            onNavigate?.('dashboard');
          }}
        >
          <i className="bi bi-cart-check-fill text-success fs-4"></i>
          <span>Venda Fácil</span>
        </a>

        {/* Botão Hambúrguer (Mobile) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links de Navegação */}
        <div className="collapse navbar-collapse p-2" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-1">
            {menuItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <li className="nav-item" key={item.id}>
                  <a
                    className={`nav-link px-3 rounded-2 d-flex align-items-center gap-2 ${
                      isActive ? 'active bg-success text-white fw-semibold' : ''
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate?.(item.id);
                    }}
                  >
                    <i className={`bi ${item.icon}`}></i>
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Área direita (Operador) */}
          <div className="d-flex align-items-center gap-2">
            <span className="text-light small me-2">
              <i className="bi bi-person-circle me-1"></i> Administrador
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}
