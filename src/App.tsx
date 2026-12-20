
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { DashboardLayout } from './layouts/DashboardLayout'
import { LandingPage } from './pages/LandingPage'
import { LoginPage } from './pages/LoginPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { OnboardingPage } from './pages/OnboardingPage'
import { RegisterPage } from './pages/RegisterPage'
import { AssistantPage } from './pages/dashboard/AssistantPage'
import { DashboardOverviewPage } from './pages/dashboard/DashboardOverviewPage'
import { ProfilePage } from './pages/dashboard/ProfilePage'
import { ProgressPage } from './pages/dashboard/ProgressPage'
import RoadmapsPage from './pages/dashboard/RoadmapsPage'
import { SettingsPage } from './pages/dashboard/SettingsPage'
import { TasksPage } from './pages/dashboard/TasksPage'

export function App() {
  return (
    <BrowserRouter basename="/SkillPilot-AI">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardOverviewPage />} />
          <Route path="roadmaps" element={<RoadmapsPage />} />
          <Route path="tasks" element={<TasksPage />} />
          <Route path="assistant" element={<AssistantPage />} />
          <Route path="progress" element={<ProgressPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
