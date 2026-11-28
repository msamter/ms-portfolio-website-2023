import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { SitemapPage } from './pages/SitemapPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="/index" element={<Navigate to="/" replace />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="/home.html" element={<Navigate to="/" replace />} />

        <Route path="/work" element={<WorkPage />} />
        <Route path="/work.html" element={<Navigate to="/work" replace />} />

        <Route path="/about" element={<AboutPage />} />
        <Route path="/about.html" element={<Navigate to="/about" replace />} />

        <Route path="/contact" element={<ContactPage />} />
        <Route
          path="/contact.html"
          element={<Navigate to="/contact" replace />}
        />

        <Route
          path="/casestudy1"
          element={<CaseStudyPage studyId="casestudy1" />}
        />
        <Route
          path="/casestudy1.html"
          element={<Navigate to="/casestudy1" replace />}
        />

        <Route
          path="/casestudy2"
          element={<CaseStudyPage studyId="casestudy2" />}
        />
        <Route
          path="/casestudy2.html"
          element={<Navigate to="/casestudy2" replace />}
        />

        <Route
          path="/casestudy3"
          element={<CaseStudyPage studyId="casestudy3" />}
        />
        <Route
          path="/casestudy3.html"
          element={<Navigate to="/casestudy3" replace />}
        />

        <Route path="/sitemap" element={<SitemapPage />} />
        <Route
          path="/sitemap.html"
          element={<Navigate to="/sitemap" replace />}
        />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
