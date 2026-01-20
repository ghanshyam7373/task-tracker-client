import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { AuthProvider } from "./auth/AuthContext.jsx";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "./theme";
import { ProjectProvider } from "./context/ProjectContext.jsx";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <ProjectProvider>
          <AuthProvider>
            <App />
          </AuthProvider>
        </ProjectProvider>
      </LocalizationProvider>
    </ThemeProvider>
  </StrictMode>,
);
