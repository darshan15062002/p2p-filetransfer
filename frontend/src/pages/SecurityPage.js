import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import InternalLinks from '../components/InternalLinks';

const SecurityPage = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Does FileDrift store my files?",
        "acceptedAnswer": { "@type": "Answer", "text": "No. FileDrift never stores your files. Files transfer directly between browsers using WebRTC. Our signaling server only exchanges connection metadata — it never sees or handles file data." }
      },
      {
        "@type": "Question",
        "name": "How does FileDrift encrypt files?",
        "acceptedAnswer": { "@type": "Answer", "text": "All WebRTC data channels use mandatory DTLS encryption. Encryption keys are generated in-browser and never shared with FileDrift's servers. Even if data passes through a TURN relay, the relay cannot decrypt the contents." }
      },
      {
        "@type": "Question",
        "name": "What data does FileDrift collect?",
        "acceptedAnswer": { "@type": "Answer", "text": "FileDrift collects no personal data. No accounts, no emails, no names. The signaling server temporarily processes connection metadata (IP addresses for WebRTC negotiation) but does not log or store this data." }
      },
    ]
  };

  return (
    <>
      <SEO
        title="Security & Privacy — How FileDrift Protects Your Files"
        description="FileDrift never stores your files. All transfers are end-to-end encrypted using DTLS. Learn exactly how we protect your data and privacy."
        canonical="https://filedrift.app/security"
        schema={schema}
      />

      {/* Hero */}
      <section className="section" style={{ paddingBottom: '3rem' }}>
        <div className="container-narrow text-center">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
            <div style={{
              width: '56px', height: '56px', borderRadius: 'var(--radius-sm)',
              background: 'rgba(59, 139, 212, 0.05)', border: '1px solid var(--color-accent-blue-border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 1.5rem', fontSize: '1.25rem', color: 'var(--color-accent-blue)'
            }}>
              🔒
            </div>
            <h1>Security & Privacy</h1>
            <p style={{ fontSize: '1.1rem', margin: '1rem auto 0', maxWidth: '600px', color: 'var(--color-text-muted)' }}>
              Your files never touch our servers. All transfers are encrypted end-to-end. Here's exactly how it works and what we do (and don't) collect.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Promise */}
      <section className="section-sm" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container-narrow">
          <div className="gradient-line" style={{ marginBottom: '2rem' }} />

          <h2 style={{ marginBottom: '1.5rem', color: 'var(--color-text-primary)' }}>Our security promise</h2>

          <div className="grid md:grid-cols-3 gap-6" style={{ marginBottom: '2rem' }}>
            {[
              { icon: '🚫', title: 'No server storage', desc: 'Files transfer directly between browsers. Nothing is ever uploaded to or stored on our servers.' },
              { icon: '🔒', title: 'End-to-end encrypted', desc: 'All WebRTC connections use mandatory DTLS encryption. Only the sender and receiver can see the data.' },
              { icon: '👤', title: 'Zero data collection', desc: 'No accounts, no emails, no tracking. We don\'t know who you are or what you\'re sending.' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                className="card text-center"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>{item.icon}</div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--color-text-primary)' }}>{item.title}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Encryption Deep Dive */}
      <section className="section">
        <div className="container-narrow">
          <h2 style={{ marginBottom: '1.25rem', color: 'var(--color-text-primary)' }}>How encryption works in FileDrift</h2>
          <p style={{ marginBottom: '1.5rem', lineHeight: 1.7, color: 'var(--color-text-muted)' }}>
            FileDrift uses <strong style={{ color: 'var(--color-text-primary)' }}>WebRTC data channels</strong> for file transfer. The WebRTC specification <strong style={{ color: 'var(--color-text-primary)' }}>mandates DTLS (Datagram Transport Layer Security) encryption</strong> for all data channels — this isn't something we added; it's built into the browser's WebRTC implementation and cannot be disabled.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            {[
              { title: 'Key generation happens in-browser', detail: 'When two browsers connect via WebRTC, they perform a DTLS handshake. Each browser generates its own cryptographic keys using the Web Crypto API. These keys never leave the browser and are never shared with FileDrift\'s servers.' },
              { title: 'Data is encrypted before transmission', detail: 'Every chunk of your file is encrypted using the session keys before it leaves your browser. The encrypted data travels through the peer-to-peer connection. The recipient\'s browser decrypts each chunk upon arrival.' },
              { title: 'TURN relays can\'t read your data', detail: 'If a direct P2P connection isn\'t possible (due to strict firewalls), WebRTC uses a TURN relay server as a fallback. The relay forwards encrypted packets between browsers but does not have the decryption keys — it can only see encrypted bytes.' },
              { title: 'Perfect forward secrecy', detail: 'Each WebRTC session generates unique keys. Even if keys from one session were somehow compromised, they cannot be used to decrypt data from any other session. Past transfers remain secure.' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                className="card-flat"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <h4 style={{ marginBottom: '0.4rem', color: 'var(--color-text-primary)' }}>{item.title}</h4>
                <p style={{ fontSize: '0.9rem', margin: 0, lineHeight: 1.6, color: 'var(--color-text-muted)' }}>{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* No Storage */}
      <section className="section" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container-narrow">
          <h2 style={{ marginBottom: '1.25rem', color: 'var(--color-text-primary)' }}>Nothing is stored — ever</h2>
          <p style={{ marginBottom: '1.5rem', lineHeight: 1.7, color: 'var(--color-text-muted)' }}>
            Unlike cloud file sharing services, FileDrift has <strong style={{ color: 'var(--color-text-primary)' }}>no file storage infrastructure</strong>. There are no databases, no file systems, no blob storage, no CDN caching your files. Here's the complete list of what our servers handle:
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '1rem', color: 'var(--color-accent-blue)' }}>
                ✓ What our signaling server does
              </h3>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {[
                  'Assigns a temporary random session ID to each browser',
                  'Relays WebRTC SDP offers and answers between browsers',
                  'Relays ICE candidates to help browsers find each other',
                  'Maintains a WebSocket connection during the session',
                ].map((item) => (
                  <li key={item} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                    <span style={{ color: 'var(--color-accent-blue)', flexShrink: 0 }}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '1rem', color: 'var(--color-text-dimmed)' }}>
                ✗ What our server never does
              </h3>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {[
                  'Store, cache, or process any file data',
                  'Log file names, sizes, or types',
                  'Record IP addresses or user identifiers',
                  'Track transfer history or usage patterns',
                  'Require or store account information',
                ].map((item) => (
                  <li key={item} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                    <span style={{ color: 'var(--color-text-dimmed)', flexShrink: 0 }}>✗</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Data Flow */}
      <section className="section">
        <div className="container-narrow">
          <h2 style={{ marginBottom: '1.25rem', color: 'var(--color-text-primary)' }}>Data flow during a transfer</h2>
          <p style={{ marginBottom: '1.5rem', lineHeight: 1.7, color: 'var(--color-text-muted)' }}>
            Here's exactly what data flows where during a FileDrift file transfer:
          </p>

          <div className="diagram-container" style={{ background: 'var(--color-bg)' }}>
            {[
              { from: 'Your Browser', to: 'Signaling Server', data: 'Session ID, SDP offer, ICE candidates', encrypted: false, note: 'Connection metadata only — no file data' },
              { from: 'Signaling Server', to: 'Recipient\'s Browser', data: 'Session ID, SDP answer, ICE candidates', encrypted: false, note: 'Connection metadata only — no file data' },
              { from: 'Your Browser', to: 'Recipient\'s Browser', data: 'File chunks (256KB each)', encrypted: true, note: 'Direct P2P — DTLS encrypted end-to-end' },
            ].map((flow, i) => (
              <div key={i} style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.25rem',
                padding: '0.9rem 1.15rem',
                background: flow.encrypted ? 'rgba(59, 139, 212, 0.03)' : 'var(--color-surface)',
                borderRadius: 'var(--radius-sm)',
                border: flow.encrypted ? '1px solid var(--color-accent-blue-border)' : '1px solid var(--color-border)',
                marginBottom: i < 2 ? '0.75rem' : 0,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}>
                  <span style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{flow.from}</span>
                  <span style={{ color: flow.encrypted ? 'var(--color-accent-blue)' : 'var(--color-text-dimmed)' }}>→</span>
                  <span style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{flow.to}</span>
                  {flow.encrypted && <span className="badge" style={{ background: 'rgba(59, 139, 212, 0.1)', borderColor: 'var(--color-accent-blue-border)', color: 'var(--color-accent-blue)', fontSize: '0.65rem', padding: '1px 6px' }}>🔒 Encrypted</span>}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                  <strong style={{ color: 'var(--color-text-primary)' }}>Data:</strong> {flow.data}
                </div>
                <div style={{ fontSize: '0.75rem', color: flow.encrypted ? 'var(--color-accent-blue)' : 'var(--color-text-dimmed)', fontStyle: 'italic' }}>
                  {flow.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Source */}
      <section className="section" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container-narrow">
          <h2 style={{ marginBottom: '1.25rem', color: 'var(--color-text-primary)' }}>Open source transparency</h2>
          <p style={{ lineHeight: 1.7, marginBottom: '1rem', color: 'var(--color-text-muted)' }}>
            FileDrift's code is open source. You don't need to take our word for any of the security claims on this page — you can read the code yourself and verify that files never touch our servers, that encryption is handled by the browser's native WebRTC implementation, and that no personal data is collected.
          </p>
          <p style={{ lineHeight: 1.7, color: 'var(--color-text-muted)' }}>
            We believe transparency is a core component of trust. Open source means security researchers, privacy advocates, and anyone else can audit our code and hold us accountable.
          </p>
        </div>
      </section>

      {/* Internal Links */}
      <section className="section">
        <div className="container-narrow">
          <InternalLinks
            title="Related Pages"
            links={[
              { label: 'How P2P Transfer Works', path: '/how-it-works', description: 'The complete technical explanation' },
              { label: 'End-to-End Encryption', path: '/features/end-to-end-encryption', description: 'Feature deep-dive on encryption' },
              { label: 'Is File Sharing Safe?', path: '/blog/is-file-sharing-safe', description: 'Blog post on file sharing security' },
              { label: 'FileDrift vs Google Drive', path: '/vs/google-drive', description: 'Compare privacy models' },
            ]}
          />
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)' }}>
        <div className="container text-center">
          <h2 style={{ color: 'var(--color-text-primary)', marginBottom: '1rem' }}>
            Share files with confidence
          </h2>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
            End-to-end encrypted. No server storage. No data collection.
          </p>
          <Link to="/" className="btn btn-primary btn-lg" style={{ textDecoration: 'none' }}>
            Send Files Securely →
          </Link>
        </div>
      </section>
    </>
  );
};

export default SecurityPage;
