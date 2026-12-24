import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollProgress } from './components/ScrollProgress';
import { Home } from './pages/Home';
import { ProjectAutonomousQA } from './pages/ProjectAutonomousQA';
import { ProjectSyncUp } from './pages/ProjectSyncUp';
import { ProjectExpenseTracker } from './pages/ProjectExpenseTracker';

function HashScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 90);
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F3F3]">
      <ScrollProgress />
      <Navbar />
      <HashScrollHandler />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/autonomous-ai-qa" element={<ProjectAutonomousQA />} />
          <Route path="/work/syncup" element={<ProjectSyncUp />} />
          <Route path="/work/smart-expense-tracker" element={<ProjectExpenseTracker />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
