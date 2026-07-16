import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import InternalLinks from '../components/InternalLinks';

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HowTo",
      "name": "How to share files peer-to-peer with FileDrift",
      "description": "Send files directly browser-to-browser using WebRTC — no upload, no server storage.",
      "step": [
        { "@type": "HowToStep", "name": "Select your file", "text": "Open filedrift.app and drag-and-drop or browse to select any file." },
        { "@type": "HowToStep", "name": "Share the link", "text": "Copy the generated link or scan the QR code on the receiving device." },
        { "@type": "HowToStep", "name": "Transfer starts", "text": "The recipient opens the link and the file transfers directly between browsers using WebRTC." },
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How does peer-to-peer file sharing work?",
          "acceptedAnswer": { "@type": "Answer", "text": "Peer-to-peer file sharing creates a direct connection between two devices, allowing files to transfer without passing through a central server. FileDrift uses WebRTC to establish this connection through the browser." }
        },
        {
          "@type": "Question",
          "name": "What is WebRTC?",
          "acceptedAnswer": { "@type": "Answer", "text": "WebRTC (Web Real-Time Communication) is a free, open-source technology built into modern browsers that enables direct browser-to-browser communication. It powers video calls, voice chat, and file transfers without plugins or apps." }
        },
        {
          "@type": "Question",
          "name": "Is peer-to-peer file sharing encrypted?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes, when using WebRTC. All WebRTC connections are encrypted by default using DTLS (Datagram Transport Layer Security). Encryption is mandatory in the WebRTC specification — it cannot be disabled." }
        },
      ]
    }
  ]
};

const fadeIn = {
  hidden: { opacity: 0, y: 15 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.4 }
  }),
};

const HowItWorksPage = () => {
  return (
    <>
      <SEO
        title="How FileDrift Works — Peer-to-Peer File Sharing Explained"
        description="Learn how FileDrift uses WebRTC to transfer files directly between browsers. No cloud upload, no server storage — just a direct, encrypted connection between devices."
        canonical="https://filedrift.app/how-it-works"
        schema={schema}
      />

      {/* ═══ Hero ═══ */}
      <section className="section" style={{ paddingBottom: '3rem' }}>
        <div className="container-narrow text-center">
          <motion.div initial="hidden" animate="visible">
            <motion.span variants={fadeIn} custom={0} className="badge" style={{ marginBottom: '1.25rem', display: 'inline-flex' }}>
              Technology
            </motion.span>
            <motion.h1 variants={fadeIn} custom={1}>
              How peer-to-peer file transfer works
            </motion.h1>
            <motion.p variants={fadeIn} custom={2} style={{ fontSize: '1.1rem', margin: '1rem auto 0', maxWidth: '600px', color: 'var(--color-text-muted)' }}>
              FileDrift uses WebRTC to transfer files directly between browsers. No cloud upload, no server storage — just a direct, encrypted connection between your device and the recipient's.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ═══ Section 1: What is P2P? ═══ */}
      <section className="section-sm" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container-narrow">
          <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 style={{ marginBottom: '1rem', color: 'var(--color-text-primary)' }}>What is peer-to-peer file sharing?</h2>
            <p style={{ fontSize: '1rem', lineHeight: 1.7, marginBottom: '1.25rem', color: 'var(--color-text-muted)' }}>
              <strong style={{ color: 'var(--color-text-primary)' }}>Peer-to-peer (P2P) file sharing is a method of transferring files directly between two devices without routing through a central server.</strong> Instead of uploading your file to a company's cloud storage and having the recipient download it, the file goes straight from your device to theirs.
            </p>
            <p style={{ lineHeight: 1.7, color: 'var(--color-text-muted)' }}>
              Think of it like handing someone a USB drive versus mailing a package through the post office. P2P is the digital equivalent of handing it directly — no middleman, no delay, no storage.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ═══ Section 2: Visual Diagram ═══ */}
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '2.5rem' }}>
            <h2 style={{ color: 'var(--color-text-primary)' }}>How WebRTC enables browser-to-browser transfer</h2>
            <p style={{ margin: '0.75rem auto 0', maxWidth: '600px', color: 'var(--color-text-muted)' }}>
              WebRTC (Web Real-Time Communication) is a browser technology that creates direct connections between devices. Here's how FileDrift uses it:
            </p>
          </div>

          <motion.div
            className="diagram-container"
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="grid md:grid-cols-5 gap-4 items-center">
              {/* Sender */}
              <div className="diagram-node">
                <div className="diagram-node-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                </div>
                <span style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--color-text-primary)' }}>Your Browser</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Sender</span>
              </div>

              {/* Arrow 1 */}
              <div className="diagram-arrow flex-col font-mono" style={{ fontSize: '0.7rem', color: 'var(--color-text-dimmed)' }}>
                <span style={{ fontSize: '1rem' }}>→</span>
                <span>Signal</span>
              </div>

              {/* Signaling Server */}
              <div className="diagram-node" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg)' }}>
                <div className="diagram-node-icon" style={{ background: 'rgba(59, 139, 212, 0.05)', borderColor: 'var(--color-accent-blue-border)', color: 'var(--color-accent-blue)' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="2" width="20" height="8" rx="2" />
                    <rect x="2" y="14" width="20" height="8" rx="2" />
                    <circle cx="6" cy="6" r="1" fill="currentColor" />
                    <circle cx="6" cy="18" r="1" fill="currentColor" />
                  </svg>
                </div>
                <span style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--color-text-primary)' }}>Signaling Server</span>
                <span style={{ fontSize: '0.7rem', color: 'var(--color-accent-blue)', fontWeight: 500 }}>Only metadata</span>
                <span style={{ fontSize: '0.7rem', color: 'var(--color-text-dimmed)' }}>Never sees files</span>
              </div>

              {/* Arrow 2 */}
              <div className="diagram-arrow flex-col font-mono" style={{ fontSize: '0.7rem', color: 'var(--color-text-dimmed)' }}>
                <span style={{ fontSize: '1rem' }}>→</span>
                <span>Signal</span>
              </div>

              {/* Receiver */}
              <div className="diagram-node">
                <div className="diagram-node-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="5" y="2" width="14" height="20" rx="2" />
                    <circle cx="12" cy="18" r="1" fill="currentColor" />
                  </svg>
                </div>
                <span style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--color-text-primary)' }}>Their Browser</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Receiver</span>
              </div>
            </div>

            {/* Direct P2P line */}
            <div style={{ textAlign: 'center', marginTop: '2rem', padding: '1rem', background: 'rgba(59, 139, 212, 0.03)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-accent-blue-border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
                <span style={{ fontWeight: 600, color: 'var(--color-text-primary)', fontSize: '0.9rem' }}>Direct Encrypted P2P Connection</span>
                <span className="badge" style={{ background: 'rgba(59, 139, 212, 0.1)', borderColor: 'var(--color-accent-blue-border)', color: 'var(--color-accent-blue)', fontSize: '0.7rem' }}>🔒 DTLS Encrypted</span>
              </div>
              <p style={{ fontSize: '0.8rem', margin: '0.5rem 0 0', color: 'var(--color-text-muted)' }}>
                Files flow directly between browsers — the signaling server is not involved in data transfer
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══ Section 3: Step by Step (Clean indexes, no decorative badges) ═══ */}
      <section className="section" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container-narrow">
          <h2 style={{ marginBottom: '2.5rem', textAlign: 'center', color: 'var(--color-text-primary)' }}>What happens when you share a file on FileDrift</h2>

          {[
            {
              step: '1', title: 'You select a file',
              detail: 'When you drag-and-drop or browse to select a file, nothing leaves your device yet. FileDrift reads the file locally in your browser and prepares it for transfer by calculating metadata (name, size, type).',
            },
            {
              step: '2', title: 'FileDrift generates a session ID',
              detail: 'A unique, random session ID is created. This ID is embedded in the share link. It tells our signaling server which two browsers need to connect. The ID contains no information about you or your file.',
            },
            {
              step: '3', title: 'The recipient opens the link',
              detail: 'When the recipient opens the link, their browser contacts our signaling server with the session ID. The server introduces the two browsers by exchanging WebRTC connection offers and answers (SDP).',
            },
            {
              step: '4', title: 'Browsers connect directly via WebRTC',
              detail: 'Using STUN servers, both browsers discover their public network addresses. They establish a direct peer-to-peer connection with DTLS encryption. If a direct connection isn\'t possible (due to strict firewalls), a TURN relay is used — but the relay still can\'t decrypt the data.',
            },
            {
              step: '5', title: 'File transfers through the encrypted channel',
              detail: 'Your file is split into 256KB chunks and streamed through the WebRTC data channel. Each chunk is encrypted before leaving your browser. The recipient\'s browser reassembles the chunks and triggers a download when complete.',
            },
            {
              step: '6', title: 'Nothing is stored anywhere',
              detail: 'Once the transfer completes, the WebRTC connection closes. Our signaling server has already discarded the session data. The file exists only on the sender\'s and recipient\'s devices — nowhere else.',
            },
          ].map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', alignItems: 'flex-start' }}
            >
              <div className="font-mono text-sm" style={{ color: 'var(--color-accent-blue)', marginTop: '4px', flexShrink: 0, width: '32px' }}>
                [{item.step}]
              </div>
              <div>
                <h3 style={{ marginBottom: '0.4rem', fontSize: '1.1rem', color: 'var(--color-text-primary)' }}>{item.title}</h3>
                <p style={{ fontSize: '0.92rem', lineHeight: 1.6, color: 'var(--color-text-muted)' }}>{item.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══ Section 4: Why P2P is Faster ═══ */}
      <section className="section">
        <div className="container-narrow">
          <h2 style={{ marginBottom: '1rem', color: 'var(--color-text-primary)' }}>Why P2P is faster than cloud upload</h2>
          <p style={{ marginBottom: '1.5rem', lineHeight: 1.7, color: 'var(--color-text-muted)' }}>
            <strong style={{ color: 'var(--color-text-primary)' }}>Cloud-based file sharing doubles the transfer time.</strong> Your file uploads to a server (limited by your upload speed), then the recipient downloads it (limited by their download speed). With P2P, the file only travels once — directly from you to them.
          </p>
          <p style={{ marginBottom: '1.5rem', lineHeight: 1.7, color: 'var(--color-text-muted)' }}>
            The speed advantage is even more dramatic on local networks. When both devices are on the same WiFi, FileDrift's WebRTC connection routes data through the local network — bypassing the internet entirely. A 1GB file can transfer in under 10 seconds.
          </p>
          <div className="card-flat" style={{ border: '1px solid var(--color-accent-blue-border)', background: 'rgba(59, 139, 212, 0.02)' }}>
            <p style={{ fontWeight: 500, color: 'var(--color-accent-blue)', margin: 0, fontSize: '0.9rem' }}>
              💡 Same-network transfers are the signature feature. If you're sending files between your phone and laptop on the same WiFi, P2P is 10-100x faster than any cloud service.
            </p>
          </div>
        </div>
      </section>

      {/* ═══ Section 5: Security ═══ */}
      <section className="section" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container-narrow">
          <h2 style={{ marginBottom: '1rem', color: 'var(--color-text-primary)' }}>How DTLS encryption protects your files</h2>
          <p style={{ marginBottom: '1.5rem', lineHeight: 1.7, color: 'var(--color-text-muted)' }}>
            <strong style={{ color: 'var(--color-text-primary)' }}>Every WebRTC connection is encrypted by default using DTLS (Datagram Transport Layer Security).</strong> This is not optional — encryption is mandatory in the WebRTC specification. Here's what that means for your files:
          </p>
          <ul style={{ paddingLeft: '1.25rem', color: 'var(--color-text-muted)' }}>
            <li style={{ marginBottom: '0.75rem', lineHeight: 1.6 }}>
              <strong style={{ color: 'var(--color-text-primary)' }}>Encryption keys are generated in-browser</strong> — they never leave your device. FileDrift's servers don't have access to them.
            </li>
            <li style={{ marginBottom: '0.75rem', lineHeight: 1.6 }}>
              <strong style={{ color: 'var(--color-text-primary)' }}>Data is encrypted before it leaves your browser</strong> — each chunk is encrypted using the session keys before transmission.
            </li>
            <li style={{ marginBottom: '0.75rem', lineHeight: 1.6 }}>
              <strong style={{ color: 'var(--color-text-primary)' }}>Even TURN relays can't read the data</strong> — if the connection goes through a relay, the relay only sees encrypted bytes.
            </li>
            <li style={{ lineHeight: 1.6 }}>
              <strong style={{ color: 'var(--color-text-primary)' }}>No data is stored after transfer</strong> — once the connection closes, there's no record of what was sent.
            </li>
          </ul>
          <div style={{ marginTop: '1.75rem' }}>
            <Link to="/security" className="btn btn-secondary" style={{ textDecoration: 'none' }}>
              Read Our Security Documentation →
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ Section 6: Links Hub ═══ */}
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '2rem' }}>
            <h2 style={{ color: 'var(--color-text-primary)' }}>Explore FileDrift</h2>
            <p style={{ margin: '0.5rem auto 0', color: 'var(--color-text-muted)' }}>
              Learn more about specific features and use cases
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-heading)' }}>
                Use Cases
              </h3>
              <InternalLinks
                title={null}
                links={[
                  { label: 'Send Large Video Files', path: '/use-cases/send-large-video-files', description: 'No compression, no size limit' },
                  { label: 'Share on Local Network', path: '/use-cases/share-files-on-local-network', description: '100+ Mbps on same WiFi' },
                  { label: 'Transfer Between Devices', path: '/use-cases/transfer-files-between-devices', description: 'Phone, laptop, tablet — any device' },
                  { label: 'Send Without Account', path: '/use-cases/send-files-without-account', description: 'Zero friction, zero data collection' },
                ]}
              />
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-heading)' }}>
                Features
              </h3>
              <InternalLinks
                title={null}
                links={[
                  { label: 'No File Size Limit', path: '/features/no-file-size-limit', description: 'Send any file, any size' },
                  { label: 'End-to-End Encryption', path: '/features/end-to-end-encryption', description: 'DTLS encrypted by default' },
                  { label: 'No Signup Required', path: '/features/no-signup-required', description: 'No accounts, no email, no login' },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="section-sm" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)' }}>
        <div className="container text-center">
          <h2 style={{ color: 'var(--color-text-primary)', marginBottom: '1rem' }}>
            Try it yourself
          </h2>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
            No signup, no download. Just open and start transferring.
          </p>
          <Link to="/" className="btn btn-primary btn-lg" style={{ textDecoration: 'none' }}>
            Send Files Now →
          </Link>
        </div>
      </section>
    </>
  );
};

export default HowItWorksPage;
