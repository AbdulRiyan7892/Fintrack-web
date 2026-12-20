import React from "react";
import ReactDOM from "react-dom/client";
import { Toaster } from "react-hot-toast";

import App from "./App";
import "./styles/globals.css";

import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { SidebarProvider } from "./context/SidebarContext";
import { TransactionProvider } from "./context/TransactionContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <TransactionProvider>
          <SidebarProvider>
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3000,
                style: {
                  background: "var(--surface)",
                  color: "var(--text)",
                  border: "1px solid var(--border)",
                  borderRadius: "6px",
                  fontSize: "13px",
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
                },
                success: {
                  iconTheme: {
                    primary: "#2e9e5b",
                    secondary: "#ffffff",
                  },
                },
                error: {
                  iconTheme: {
                    primary: "#df514c",
                    secondary: "#ffffff",
                  },
                },
              }}
            />
            <App />
          </SidebarProvider>
        </TransactionProvider>
      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>
);
