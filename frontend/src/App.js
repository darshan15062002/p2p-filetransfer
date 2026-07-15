import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import HowItWorksPage from './pages/HowItWorksPage';
import SecurityPage from './pages/SecurityPage';
import ComparisonPage from './pages/ComparisonPage';
import UseCasePage from './pages/UseCasePage';
import FeaturePage from './pages/FeaturePage';
import FAQPage from './pages/FAQPage';
import BlogIndex from './pages/BlogIndex';
import BlogPost from './pages/BlogPost';
import ScrollToTop from './components/ScrollToTop';

const App = () => {
  return (
    <>
      <ScrollToTop />
      <Layout>
        <Routes>
          {/* Core Pages */}
          <Route path="/" element={<HomePage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/security" element={<SecurityPage />} />

          {/* Comparison Pages */}
          <Route path="/vs/:competitor" element={<ComparisonPage />} />

          {/* Use Case Pages */}
          <Route path="/use-cases/:useCase" element={<UseCasePage />} />

          {/* Feature Pages */}
          <Route path="/features/:feature" element={<FeaturePage />} />

          {/* FAQ */}
          <Route path="/faq" element={<FAQPage />} />

          {/* Blog */}
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/blog/:slug" element={<BlogPost />} />

          {/* Fallback */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Layout>
    </>
  );
};

export default App;
