import { Route, Routes, useLocation } from 'react-router-dom'
import { TopNav } from './components/TopNav'
import { PassportBanner } from './components/PassportBanner'
import { HomePage } from './pages/HomePage'
import { PassportPage } from './pages/PassportPage'
import { CatalogPage } from './pages/CatalogPage'
import { GongLibraryPage } from './pages/GongLibraryPage'
import { MyToolsPage } from './pages/MyToolsPage'
import { SavedCallsPage } from './pages/SavedCallsPage'
import { WorkflowsPage } from './pages/WorkflowsPage'
import { UsagePage } from './pages/UsagePage'
import { usePageViewTracking } from './hooks/usePageViewTracking'

const ROUTES_WITHOUT_BANNER = ['/', '/passport', '/gong-library', '/my-tools', '/saved-calls', '/usage']

function App() {
  const location = useLocation()
  const showBanner = !ROUTES_WITHOUT_BANNER.includes(location.pathname)
  usePageViewTracking()

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <TopNav />
      <main className="min-w-0 flex-1 overflow-y-auto p-6">
        <div className="mx-auto max-w-5xl">
          {showBanner && <PassportBanner />}
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/passport" element={<PassportPage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/gong-library" element={<GongLibraryPage />} />
            <Route path="/my-tools" element={<MyToolsPage />} />
            <Route path="/saved-calls" element={<SavedCallsPage />} />
            <Route path="/workflows" element={<WorkflowsPage />} />
            <Route path="/usage" element={<UsagePage />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}

export default App
