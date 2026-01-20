import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import { useAuth } from "./auth/AuthContext";
import MainPage from "./pages/MainPage";

function App() {
  const { token } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={!token ? <LoginPage /> : <Navigate to="/calendar" />}
        />
        <Route
          path="/register"
          element={!token ? <RegisterPage /> : <Navigate to="/calendar" />}
        />
        <Route
          path="/"
          element={token ? <MainPage /> : <Navigate to="/login" />}
        />
        <Route
          path="*"
          element={<Navigate to={token ? "/calendar" : "/login"} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
