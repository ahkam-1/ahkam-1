/**
 * useAuth.ts - Hook المصادقة
 * يوفر وصولًا مبسطًا لحالة المصادقة
 */

import { useAuthContext } from "@context/AuthContext";

export function useAuth() {
  const { state, login, logout, refreshUser, updateUser, hasPermission } =
    useAuthContext();

  return {
    // الحالة
    isAuthenticated: state.isAuthenticated,
    isLoading: state.isLoading,
    user: state.user,
    error: state.error,
    role: state.user?.role,

    // الإجراءات
    login,
    logout,
    refreshUser,
    updateUser,
    hasPermission,
  };
}
