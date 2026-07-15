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
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div style={{
              width: '56px', height: '56px', borderRadius: 'var(--radius-full)',
              background: 'var(--color-forest-light)', border: '1.5px solid var(--color-forest-border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.5rem', marginBottom: '1.25rem',
            }}>
              {data.icon}
            </div>
            <h1>{data.h1}</h1>
            <div style={{
              marginTop: '1.5rem', padding: '1.25rem',
              background: 'var(--color-forest-light)',
              border: '1.5px solid var(--color-forest-border)',
              borderRadius: 'var(--radius-md)',
            }}>
              <p style={{ margin: 0, fontSize: '1.05rem', fontWeight: 600, color: 'var(--color-forest-dark)', lineHeight: 1.7 }}>
                {data.claim}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why this matters */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container-narrow">
          <h2 style={{ marginBottom: '1rem' }}>Why this matters</h2>
          <p style={{ lineHeight: 1.8 }}>{data.explanation}</p>
        </div>
      </section>

      {/* How it works */}
      <section className="section">
        <div className="container-narrow">
          <h2 style={{ marginBottom: '1rem' }}>How FileDrift makes this possible</h2>
          <p style={{ lineHeight: 1.8, marginBottom: '1.5rem' }}>{data.howItWorks}</p>

          <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--color-bark-light)' }}>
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
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--color-bark)' }}>
                  <span style={{ color: 'var(--color-forest)', marginRight: '0.5rem', fontWeight: 700 }}>→</span>
                  {detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm" style={{ background: 'white' }}>
        <div className="container-narrow text-center">
          <h2 style={{ marginBottom: '1rem' }}>See it in action</h2>
          <p style={{ marginBottom: '1.5rem' }}>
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
