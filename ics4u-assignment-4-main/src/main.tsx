import "@radix-ui/themes/styles.css";
import { App } from "@ics4u-assignment-04/App";
import { ErrorBoundary } from "@ics4u-assignment-04/components";
import { Theme } from "@radix-ui/themes";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Failed to find the root element");
}

createRoot(rootElement).render(
  <StrictMode>
    <ErrorBoundary>
      <Theme>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </Theme>
    </ErrorBoundary>
  </StrictMode>,
);
