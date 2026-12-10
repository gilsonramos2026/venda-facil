import { Navigate, Route, Routes } from "react-router-dom";
import { Dashboard } from "../pages/admin/Dashboard/Dashboard";
import { Usuarios } from "../pages/admin/Usuarios/Usuarios";
import { Categorias } from "../pages/admin/Categorias/Categorias";
import { Items } from "../pages/admin/Items/Items";
import { Explore } from "../pages/admin/Explore/Explore";
import { NotFound } from "../pages/admin/NotFound";

export function AppRoutes({ user }) {
  const isAdmin = user?.role === "ROLE_ADMIN";

  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/categorias" element={<Categorias />} />
      <Route
        path="/usuarios"
        element={isAdmin ? <Usuarios /> : <Navigate to="/explore" replace />}
      />
      <Route path="/itens" element={<Items />} />
      <Route path="/explore" element={<Explore />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
