import { Routes, Route } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import DashboardPage from './pages/DashboardPage'
import RejectedClaimsPage from './pages/RejectedClaimsPage'
import ClaimDetailPage from './pages/ClaimDetailPage'
import PrecheckPage from './pages/PrecheckPage'
import RecoveryReportPage from './pages/RecoveryReportPage'
import SettingsPage from './pages/SettingsPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/claims/rejected" element={<RejectedClaimsPage />} />
        <Route path="/claims/detail" element={<ClaimDetailPage />} />
        <Route path="/claims/precheck" element={<PrecheckPage />} />
        <Route path="/recovery" element={<RecoveryReportPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AppLayout>
  )
}

export default App
