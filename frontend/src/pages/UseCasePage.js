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
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="badge badge-forest" style={{ marginBottom: '1.25rem', display: 'inline-flex' }}>
              Use Case
            </span>
            <h1>{data.h1}</h1>
            <p style={{ fontSize: '1.1rem', margin: '1rem 0 0', lineHeight: 1.8 }}>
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
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-forest)' }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-bark-light)', marginTop: '0.25rem' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container-narrow">
          <h2 style={{ marginBottom: '1rem' }}>The problem</h2>
          <p style={{ lineHeight: 1.8 }}>{data.problem}</p>
        </div>
      </section>

      {/* Solution */}
      <section className="section">
        <div className="container-narrow">
          <h2 style={{ marginBottom: '1rem' }}>
            The FileDrift solution
          </h2>
          <p style={{ lineHeight: 1.8 }}>{data.solution}</p>
        </div>
      </section>

      {/* Steps */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container-narrow">
          <h2 style={{ marginBottom: '2rem', textAlign: 'center' }}>How to do it</h2>
          {data.steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              style={{ display: 'flex', gap: '1.25rem', marginBottom: '1.75rem', alignItems: 'flex-start' }}
            >
              <div className="step-number">{i + 1}</div>
              <div>
                <h3 style={{ marginBottom: '0.4rem', fontSize: '1.1rem' }}>{step.title}</h3>
                <p style={{ fontSize: '0.95rem', lineHeight: 1.7, margin: 0 }}>{step.description}</p>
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
      <section className="section-sm" style={{ background: 'var(--color-bark)', color: 'var(--color-parchment)' }}>
        <div className="container text-center">
          <h2 style={{ color: 'var(--color-parchment)', marginBottom: '1rem' }}>
            Ready to try it?
          </h2>
          <p style={{ color: 'rgba(253,246,227,0.7)', marginBottom: '1.5rem' }}>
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
