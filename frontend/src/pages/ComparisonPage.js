import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import ComparisonTable from '../components/ComparisonTable';
import FAQAccordion from '../components/FAQAccordion';
import InternalLinks from '../components/InternalLinks';
import { competitors } from '../data/vsData';

const ComparisonPage = () => {
  const { competitor } = useParams();
  const data = competitors[competitor];

  if (!data) return <Navigate to="/" replace />;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": data.faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
    }))
  };

  return (
    <>
      <SEO
        title={data.title}
        description={data.description}
        canonical={`https://filedrift.app/vs/${data.slug}`}
        schema={schema}
      />

      {/* Hero */}
      <section className="section" style={{ paddingBottom: '2rem' }}>
        <div className="container-narrow text-center">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
            <span className="badge" style={{ marginBottom: '1.25rem', display: 'inline-flex' }}>
              Comparison
            </span>
            <h1 style={{ color: 'var(--color-text-primary)' }}>{data.title}</h1>
            <p style={{ fontSize: '1.1rem', margin: '1rem auto 0', maxWidth: '600px', color: 'var(--color-text-muted)' }}>
              {data.heroSubtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section-sm" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--color-text-primary)' }}>Feature comparison</h2>
            <ComparisonTable headers={data.headers} rows={data.rows} highlightCol={1} />
          </motion.div>
        </div>
      </section>

      {/* Pros & Cons */}
      <section className="section">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8">
            {/* FileDrift Pros */}
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', color: 'var(--color-text-primary)' }}>
                <span style={{ color: 'var(--color-accent-blue)' }}>✓</span> Where FileDrift wins
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {data.prosFileDrift.map((pro, i) => (
                  <div
                    key={i}
                    className="card-flat"
                    style={{ background: 'rgba(59, 139, 212, 0.02)', borderColor: 'var(--color-accent-blue-border)' }}
                  >
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                      <span style={{ color: 'var(--color-accent-blue)', marginRight: '0.5rem', fontWeight: 600 }}>✓</span>
                      {pro}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Competitor Pros */}
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', color: 'var(--color-text-primary)' }}>
                <span style={{ color: 'var(--color-text-dimmed)' }}>★</span> Where {data.name} wins
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {data.prosCompetitor.map((pro, i) => (
                  <div key={i} className="card-flat">
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                      <span style={{ color: 'var(--color-text-dimmed)', marginRight: '0.5rem' }}>★</span>
                      {pro}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Verdict */}
      <section className="section-sm" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container-narrow">
          <h2 style={{ marginBottom: '1rem', color: 'var(--color-text-primary)' }}>The verdict</h2>
          <p style={{ fontSize: '1rem', lineHeight: 1.7, color: 'var(--color-text-muted)' }}>{data.verdict}</p>

          <div style={{ marginTop: '2rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            <Link to="/" className="btn btn-primary" style={{ textDecoration: 'none' }}>
              Try FileDrift Free →
            </Link>
            <Link to="/how-it-works" className="btn btn-secondary" style={{ textDecoration: 'none' }}>
              How FileDrift Works
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container-narrow">
          <h2 style={{ marginBottom: '1.5rem', textAlign: 'center', color: 'var(--color-text-primary)' }}>
            FileDrift vs {data.name} — Common questions
          </h2>
          <FAQAccordion items={data.faqs} />
        </div>
      </section>

      {/* Internal Links */}
      <section className="section" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)' }}>
        <div className="container-narrow">
          <InternalLinks
            title="Related Pages"
            links={[
              { label: 'How FileDrift Works', path: '/how-it-works', description: 'P2P technology explained' },
              { label: 'Security & Privacy', path: '/security', description: 'Our encryption & privacy policy' },
              { label: 'No File Size Limit', path: '/features/no-file-size-limit', description: 'Send any file, any size' },
              { label: 'FAQ', path: '/faq', description: 'All your questions answered' },
            ]}
          />
        </div>
      </section>
    </>
  );
};

export default ComparisonPage;
