import { Link, NavLink } from "react-router-dom";

export function MenuBar({ user, onLogout }) {
  const isAdmin = user?.role === "ROLE_ADMIN";

  const menuItems = [
    { to: "/", label: "Dashboard", icon: "bi-speedometer2", end: true },
    { to: "/explore", label: "Explore", icon: "bi-compass" },
    { to: "/itens", label: "Items", icon: "bi-box-seam" },
    { to: "/categorias", label: "Categorias", icon: "bi-tags" },
    ...(isAdmin
      ? [{ to: "/usuarios", label: "Usuários", icon: "bi-people" }]
      : []),
  ];

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm sticky-top">
      <div className="container-fluid px-4">
        {/* Logo / Marca */}
        <Link
          className="navbar-brand fw-bold d-flex align-items-center gap-2"
          to="/"
        >
          <i className="bi bi-cart-check-fill text-success fs-4"></i>
          <span>Venda Fácil</span>
        </Link>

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
            {menuItems.map((item) => (
              <li className="nav-item" key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `nav-link px-3 rounded-2 d-flex align-items-center gap-2 ${
                      isActive ? "active bg-success text-white fw-semibold" : ""
                    }`
                  }
                >
                  <i className={`bi ${item.icon}`}></i>
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Área direita (Operador logado + Botão Sair) */}
          <div className="d-flex align-items-center gap-3 mt-2 mt-lg-0 pt-2 pt-lg-0 border-top border-secondary border-lg-0">
            <span className="text-light small d-flex align-items-center gap-2">
              <i className="bi bi-person-circle text-success fs-5"></i>
              <span>
                {user?.name || "Administrador"}{" "}
                <span className="badge bg-secondary ms-1">
                  {isAdmin ? "Admin" : "Caixa"}
                </span>
              </span>
            </span>

            {onLogout && (
              <button
                type="button"
                className="btn btn-outline-danger btn-sm d-flex align-items-center gap-1"
                onClick={onLogout}
                title="Sair do sistema"
              >
                <i className="bi bi-box-arrow-right"></i>
                <span>Sair</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
