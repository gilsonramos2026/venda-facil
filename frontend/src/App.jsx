import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./routes/AppRoutes";
import { MenuBar } from "./components/menuBar/MenuBar";

export default function App() {
  return (
    <BrowserRouter>
      <MenuBar />
      <main>
        <AppRoutes />
      </main>
    </BrowserRouter>
  );
}