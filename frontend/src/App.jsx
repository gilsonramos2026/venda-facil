import { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import { getAuthUser, logout } from "./service/AuthService";
import { AppRoutes } from "./routes/AppRoutes";
import { MenuBar } from "./components/menuBar/MenuBar";
import { Login } from "./pages/admin/login/Login";

export default function App() {
  const [authUser, setAuthUser] = useState(() => getAuthUser());

  if (!authUser) {
    return <Login onLoginSuccess={setAuthUser} />;
  }

  return (
    <BrowserRouter>
      <div className="min-vh-100 bg-light d-flex flex-column">
        <MenuBar user={authUser} onLogout={logout} />
        <main className="flex-grow-1">
          <AppRoutes user={authUser} />
        </main>
      </div>
    </BrowserRouter>
  );
}
