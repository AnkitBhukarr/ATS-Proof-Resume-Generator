import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Provider, useDispatch, useSelector } from "react-redux";
import { store } from "./store/store";
import { setUser } from "./store/userSlice";
import Navbar from "./components/common/Navbar";
import LandingPage from "./components/LandingPage";
import SplitLayout from "./components/builder/SplitLayout";
import UserDashboard from "./components/dashboard/UserDashboard";
import AuthPage from "./components/common/AuthPage";

function AppRoutes() {
  const dispatch = useDispatch();
  const { token } = useSelector(s => s.user);
  const location = useLocation();

  useEffect(() => {
    const stored = localStorage.getItem("cf_session");
    if (stored) {
      try {
        const session = JSON.parse(stored);
        dispatch(setUser(session));
      } catch {
        localStorage.removeItem("cf_session");
      }
    }
  }, [dispatch]);

  const showNav = !["/login", "/register", "/"].includes(location.pathname) && token;

  return (
    <>
      {showNav && <Navbar />}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
        <Route path="/builder" element={token ? <SplitLayout /> : <Navigate to="/login" replace />} />
        <Route path="/dashboard" element={token ? <UserDashboard /> : <Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </Provider>
  );
}
