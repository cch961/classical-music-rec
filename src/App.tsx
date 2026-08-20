import { HashRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import ComposersPage from './pages/ComposersPage'
import ComposerDetailPage from './pages/ComposerDetailPage'
import WorkDetailPage from './pages/WorkDetailPage'
import RecommendationsPage from './pages/RecommendationsPage'

export default function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/composers" element={<ComposersPage />} />
          <Route path="/composers/:slug" element={<ComposerDetailPage />} />
          <Route path="/works/:workId" element={<WorkDetailPage />} />
          <Route path="/recommendations" element={<RecommendationsPage />} />
        </Routes>
      </Layout>
    </HashRouter>
  )
}
