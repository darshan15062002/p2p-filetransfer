import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import InternalLinks from '../components/InternalLinks';
import { useCases } from '../data/useCaseData';

const UseCasePage = () => {
  const { useCase } = useParams();
  const data = useCases[useCase];

  if (!data) return <Navigate to="/" replace />;

  return (
    <>
      <SEO
        title={data.title}
        description={data.description}
        canonical={`https://filedrift.app/use-cases/${data.slug}`}
      />

      {/* Hero */}
      <section className="section" style={{ paddingBottom: '2rem' }}>
        <div className="container-narrow">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
            <span className="badge" style={{ marginBottom: '1.25rem', display: 'inline-flex' }}>
              Use Case
            </span>
            <h1 style={{ color: 'var(--color-text-primary)' }}>{data.h1}</h1>
            <p style={{ fontSize: '1.1rem', margin: '1rem 0 0', lineHeight: 1.7, color: 'var(--color-text-muted)' }}>
              {data.firstParagraph}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="section-sm" style={{ paddingTop: 0 }}>
        <div className="container-narrow">
          <div className="trust-bar">
            {data.stats.map((stat) => (
              <div key={stat.label} className="text-center" style={{ padding: '0 1rem' }}>
                <div className="font-mono" style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--color-accent-blue)' }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="section" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container-narrow">
          <h2 style={{ marginBottom: '1rem', color: 'var(--color-text-primary)' }}>The problem</h2>
          <p style={{ lineHeight: 1.7, color: 'var(--color-text-muted)' }}>{data.problem}</p>
        </div>
      </section>

      {/* Solution */}
      <section className="section">
        <div className="container-narrow">
          <h2 style={{ marginBottom: '1rem', color: 'var(--color-text-primary)' }}>
            The FileDrift solution
          </h2>
          <p style={{ lineHeight: 1.7, color: 'var(--color-text-muted)' }}>{data.solution}</p>
        </div>
      </section>

      {/* Steps (using [1] index style) */}
      <section className="section" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container-narrow">
          <h2 style={{ marginBottom: '2rem', textAlign: 'center', color: 'var(--color-text-primary)' }}>How to do it</h2>
          {data.steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              style={{ display: 'flex', gap: '1rem', marginBottom: '1.75rem', alignItems: 'flex-start' }}
            >
              <div className="font-mono text-sm" style={{ color: 'var(--color-accent-blue)', marginTop: '4px', flexShrink: 0, width: '32px' }}>
                [{i + 1}]
              </div>
              <div>
                <h3 style={{ marginBottom: '0.4rem', fontSize: '1.1rem', color: 'var(--color-text-primary)' }}>{step.title}</h3>
                <p style={{ fontSize: '0.92rem', lineHeight: 1.6, margin: 0, color: 'var(--color-text-muted)' }}>{step.description}</p>
              </div>
            </motion.div>
          ))}

          <div className="text-center" style={{ marginTop: '2rem' }}>
            <Link to="/" className="btn btn-primary btn-lg" style={{ textDecoration: 'none' }}>
              Try It Now — Free →
            </Link>
          </div>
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

      {/* CTA */}
      <section className="section-sm" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)' }}>
        <div className="container text-center">
          <h2 style={{ color: 'var(--color-text-primary)', marginBottom: '1rem' }}>
            Ready to try it?
          </h2>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
            No signup. No upload. No limits.
          </p>
          <Link to="/" className="btn btn-primary btn-lg" style={{ textDecoration: 'none' }}>
            Send Files Now →
          </Link>
        </div>
      </section>
    </>
  );
};

export default UseCasePage;
