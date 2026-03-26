import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout.jsx'
import AuthLanding from './components/AuthLanding.jsx'
import LoadingScreen from './components/LoadingScreen.jsx'
import { useAuth } from './context/AuthContext.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import IdeasPage from './pages/IdeasPage.jsx'
import LaunchPlanPage from './pages/LaunchPlanPage.jsx'

function ProtectedRoutes() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/ideas" element={<IdeasPage />} />
        <Route path="/launch-plan" element={<LaunchPlanPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppLayout>
  )
}

export default function App() {
  const { status, user } = useAuth()

  if (status === 'loading') {
    return <LoadingScreen />
  }

  return user ? <ProtectedRoutes /> : <AuthLanding />
}
