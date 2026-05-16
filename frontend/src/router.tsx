/**
 * router.tsx - التوجيه
 */
import React from "react";
import { createBrowserRouter, Navigate, Outlet } from "react-router-dom";
import { LoginPage } from "@pages/LoginPage";
import { DashboardPage } from "@pages/DashboardPage";
import { UploadRejectedPage } from "@pages/UploadRejectedPage";
import { RejectedClaimsPage } from "@pages/RejectedClaimsPage";
import { ClaimDetailPage } from "@pages/ClaimDetailPage";
import { AppealEditorPage } from "@pages/AppealEditorPage";
import { PrecheckPage } from "@pages/PrecheckPage";
import { PrecheckResultPage } from "@pages/PrecheckResultPage";
import { SettingsPage } from "@pages/SettingsPage";
import { NotFoundPage } from "@pages/NotFoundPage";

/** حماية المسارات */
function ProtectedRoute() {
  const token = localStorage.getItem("ahkam_auth_token");
  return token ? <Outlet /> : <Navigate to="/login" replace />;
}

export const router = createBrowserRouter([
  { path: "/login", element: <LoginPage /> },
  {
    element: <ProtectedRoute />,
    children: [
      { path: "/", element: <Navigate to="/dashboard" replace /> },
      { path: "/dashboard", element: <DashboardPage /> },
      { path: "/claims/rejected/upload", element: <UploadRejectedPage /> },
      { path: "/claims/rejected", element: <RejectedClaimsPage /> },
      { path: "/claims/rejected/:id", element: <ClaimDetailPage /> },
      { path: "/claims/rejected/:id/appeal", element: <AppealEditorPage /> },
      { path: "/claims/precheck", element: <PrecheckPage /> },
      { path: "/claims/precheck/:id/result", element: <PrecheckResultPage /> },
      { path: "/settings", element: <SettingsPage /> },
    ],
  },
  { path: "*", element: <NotFoundPage /> },
]);
