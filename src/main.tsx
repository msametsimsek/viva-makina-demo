import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router";
import App from "./App";
import ErrorBoundary from "./components/ui/ErrorBoundary";
import "@fontsource-variable/manrope";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/theme.css";
import "./styles/app.css";
import "./styles/header.css";
import "./styles/viva.css";
import "./styles/typography.css";
import "./styles/service-details.css";
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary>
      <HashRouter>
        <App />
      </HashRouter>
    </ErrorBoundary>
  </StrictMode>,
);
