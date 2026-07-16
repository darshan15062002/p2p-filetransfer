import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import InternalLinks from '../components/InternalLinks';
import { features } from '../data/featureData';

const FeaturePage = () => {
  const { feature } = useParams();
  const data = features[feature];

  if (!data) return <Navigate to="/" replace />;

  return (
    <>
      <SEO
        title={data.title}
        description={data.description}
        canonical={`https://filedrift.app/features/${data.slug}`}
      />

      {/* Hero */}
      <section className="section" style={{ paddingBottom: '2rem' }}>
        <div className="container-narrow">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
            <div style={{
              width: '56px', height: '56px', borderRadius: 'var(--radius-sm)',
              background: 'rgba(59, 139, 212, 0.05)', border: '1px solid var(--color-accent-blue-border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.5rem', marginBottom: '1.25rem', color: 'var(--color-accent-blue)'
            }}>
              {data.icon}
            </div>
            <h1 style={{ color: 'var(--color-text-primary)' }}>{data.h1}</h1>
            <div style={{
              marginTop: '1.5rem', padding: '1.25rem',
              background: 'rgba(59, 139, 212, 0.02)',
              border: '1px solid var(--color-accent-blue-border)',
              borderRadius: 'var(--radius-sm)',
            }}>
              <p style={{ margin: 0, fontSize: '1.05rem', fontWeight: 600, color: 'var(--color-text-primary)', lineHeight: 1.7 }}>
                {data.claim}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why this matters */}
      <section className="section" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container-narrow">
          <h2 style={{ marginBottom: '1rem', color: 'var(--color-text-primary)' }}>Why this matters</h2>
          <p style={{ lineHeight: 1.7, color: 'var(--color-text-muted)' }}>{data.explanation}</p>
        </div>
      </section>

      {/* How it works */}
      <section className="section">
        <div className="container-narrow">
          <h2 style={{ marginBottom: '1rem', color: 'var(--color-text-primary)' }}>How FileDrift makes this possible</h2>
          <p style={{ lineHeight: 1.7, marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>{data.howItWorks}</p>

          <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-heading)' }}>
            Technical details
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {data.technicalDetails.map((detail, i) => (
              <motion.div
                key={i}
                className="card-flat"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                  <span style={{ color: 'var(--color-accent-blue)', marginRight: '0.5rem', fontWeight: 700 }}>→</span>
                  {detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container-narrow text-center">
          <h2 style={{ marginBottom: '1rem', color: 'var(--color-text-primary)' }}>See it in action</h2>
          <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
            Try FileDrift right now — no signup, no download, no limits.
          </p>
          <Link to="/" className="btn btn-primary btn-lg" style={{ textDecoration: 'none' }}>
            Send Files Free →
          </Link>
        </div>
      </section>

      {/* Internal Links */}
      <section className="section">
        <div className="container-narrow">
          <InternalLinks
            title="Related Pages"
            links={data.relatedLinks}
          />
        </div>
      </section>
    </>
  );
};

export default FeaturePage;
