import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import FAQAccordion from '../components/FAQAccordion';
import InternalLinks from '../components/InternalLinks';
import { faqItems } from '../data/faqData';

const FAQPage = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
    }))
  };

  return (
    <>
      <SEO
        title="FileDrift FAQ — Everything You Need to Know About P2P File Sharing"
        description="Get answers to common questions about FileDrift, WebRTC file transfer, security, file size limits, browser support, and more."
        canonical="https://filedrift.app/faq"
        schema={schema}
      />

      {/* Hero */}
      <section className="section" style={{ paddingBottom: '2rem' }}>
        <div className="container-narrow text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1>Frequently Asked Questions</h1>
            <p style={{ fontSize: '1.1rem', margin: '1rem auto 0', maxWidth: '550px' }}>
              Everything you need to know about FileDrift, peer-to-peer file sharing, and WebRTC.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ List */}
      <section className="section" style={{ background: 'white', paddingTop: '2rem' }}>
        <div className="container-narrow">
          <FAQAccordion items={faqItems} />
        </div>
      </section>

      {/* Still have questions? */}
      <section className="section">
        <div className="container-narrow text-center">
          <h2 style={{ marginBottom: '1rem' }}>Still have questions?</h2>
          <p style={{ marginBottom: '1.5rem' }}>
            Check out our detailed guides and documentation:
          </p>
          <InternalLinks
            title={null}
            links={[
              { label: 'How FileDrift Works', path: '/how-it-works', description: 'Complete technical explanation' },
              { label: 'Security & Privacy', path: '/security', description: 'Full security documentation' },
              { label: 'What is WebRTC?', path: '/blog/what-is-webrtc', description: 'WebRTC technology explained' },
            ]}
          />
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm" style={{ background: 'var(--color-bark)', color: 'var(--color-parchment)' }}>
        <div className="container text-center">
          <h2 style={{ color: 'var(--color-parchment)', marginBottom: '1rem' }}>
            Ready to try it?
          </h2>
          <p style={{ color: 'rgba(253,246,227,0.7)', marginBottom: '1.5rem' }}>
            No signup needed. Just open and start sharing.
          </p>
          <Link to="/" className="btn btn-primary btn-lg" style={{ textDecoration: 'none' }}>
            Send Files Now →
          </Link>
        </div>
      </section>
    </>
  );
};

export default FAQPage;
