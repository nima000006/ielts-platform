import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ProgressProvider } from './context/ProgressContext';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import SpeakingPage from './pages/SpeakingPage';
import ReadingPage from './pages/ReadingPage';
import ListeningPage from './pages/ListeningPage';
import WritingPage from './pages/WritingPage';
import GrammarPage from './pages/GrammarPage';
import VocabularyPage from './pages/VocabularyPage';
import IdiomsPage from './pages/IdiomsPage';
import SpeakingCriteriaPage from './pages/SpeakingCriteriaPage';

export default function App() {
  return (
    <ThemeProvider>
      <ProgressProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Dashboard />} />

              {/* Unit 1 Sections */}
              <Route path="/unit/unit1/speaking"    element={<SpeakingPage />} />
              <Route path="/unit/unit1/reading"     element={<ReadingPage />} />
              <Route path="/unit/unit1/listening"   element={<ListeningPage />} />
              <Route path="/unit/unit1/writing"     element={<WritingPage />} />
              <Route path="/unit/unit1/grammar"     element={<GrammarPage />} />
              <Route path="/unit/unit1/vocabulary"  element={<VocabularyPage />} />
              <Route path="/unit/unit1/idioms"      element={<IdiomsPage />} />

              {/* Global pages */}
              <Route path="/vocabulary"        element={<VocabularyPage />} />
              <Route path="/idioms"            element={<IdiomsPage />} />
              <Route path="/speaking-criteria" element={<SpeakingCriteriaPage />} />

              {/* Catch-all */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ProgressProvider>
    </ThemeProvider>
  );
}
