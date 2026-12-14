import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import AppRoutes from "./routes/AppRoutes.jsx";
import { MyAuthContextProvider } from "./context/AuthContext.jsx";

createRoot(document.getElementById("root")).render(
  <MyAuthContextProvider>
    <AppRoutes />
  </MyAuthContextProvider>,
);
