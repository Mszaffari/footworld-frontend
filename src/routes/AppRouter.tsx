import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "@/pages/HomePage";
import LoginPage from "@/pages/auth/LoginPage";
import RegisterPage from "@/pages/auth/RegisterPage";

import AuthLayout from "@/layouts/AuthLayout";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Landing */}

        <Route path="/" element={<HomePage />} />

        {/* Authentication */}

        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;