import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import FileTransfer from '../components/FileTransfer';
import FAQAccordion from '../components/FAQAccordion';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.25, 1, 0.5, 1] }
  }),
};

const homeFAQs = [
  { question: 'Is there a file size limit?', answer: 'No. FileDrift has no file size limit. Send a 10MB document or a 100GB video — it works the same way. Since files transfer directly between browsers, there\'s no server storage to cap.' },
  { question: 'Do I need to create an account?', answer: 'No. FileDrift has no accounts, no signup, and no login. Open the website, select a file, share the link. We don\'t collect any personal information.' },
  { question: 'Is it secure?', answer: 'Yes. All transfers are encrypted end-to-end using DTLS, mandated by the WebRTC standard. Your files never touch our servers — they go directly from your browser to the recipient\'s browser.' },
  { question: 'Do both people need to be online?', answer: 'Yes. Since files transfer directly between browsers, both the sender and receiver need to have their browser tabs open. This is the tradeoff for speed and privacy — no cloud storage means real-time transfer.' },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "name": "FileDrift",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Web browser",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      "description": "FileDrift is a free browser-based P2P file sharing app. Send files of any size directly browser-to-browser using WebRTC — no signup, no cloud storage, end-to-end encrypted.",
      "url": "https://filedrift.app",
      "featureList": ["Unlimited file size", "No account required", "Peer-to-peer WebRTC transfer", "End-to-end DTLS encryption", "QR code sharing", "Works on mobile"]
    },
    {
      "@type": "FAQPage",
      "mainEntity": homeFAQs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
      }))
    }
  ]
};

const steps = [
  {
    title: 'Select your file',
    desc: 'Drag and drop or browse to choose any file — any type, any size. No upload to a server.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Node A preparing connection */}
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="12" r="3" />
        <path d="M9 12h3" strokeDasharray="3 3" />
        <path d="M6 9a6 6 0 0 1 6-6" strokeDasharray="3 3" />
      </svg>
    ),
  },
  {
    title: 'Share the link',
    desc: 'Copy the unique link or scan the QR code. Send it via text, email, or any messaging app.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Signal wave propagating */}
        <circle cx="12" cy="12" r="3" />
        <path d="M12 5a7 7 0 0 1 7 7" />
        <path d="M12 8a4 4 0 0 1 4 4" />
      </svg>
    ),
  },
  {
    title: 'Transfer instantly',
    desc: 'The recipient opens the link. Files flow directly between browsers — encrypted, fast, private.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Direct connection path */}
        <circle cx="5" cy="12" r="3" />
        <circle cx="19" cy="12" r="3" />
        <path d="M8 12h8" />
        <polygon points="13 9 16 12 13 15" fill="none" />
      </svg>
    ),
  },
];

const trustItems = [
  { icon: '🔒', label: 'End-to-End Encrypted' },
  { icon: '∞', label: 'No File Size Limit' },
  { icon: '⚡', label: 'No Account Required' },
  { icon: '🚫', label: 'No Cloud Storage' },
  { icon: '💻', label: 'Open Source' },
];

const HomePage = () => {
  return (
    <>
      <SEO
        title="FileDrift — Send files instantly, no upload, no limit"
        description="Send any size file free online — no signup, no cloud storage. FileDrift uses WebRTC to transfer files directly browser-to-browser. Faster than WeTransfer, completely private."
        canonical="https://filedrift.app"
        schema={schema}
      />

      {/* ═══ Hero Section ═══ */}
      <section className="section relative overflow-hidden" style={{ paddingTop: '2.5rem', paddingBottom: '5rem' }}>
        {/* Signature Hero Element (subtle animated connection line) */}
        <div className="absolute inset-0 pointer-events-none hidden lg:block" style={{ zIndex: 0 }}>
          <svg className="w-full h-full" viewBox="0 0 1200 600" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="150" cy="300" r="6" stroke="var(--color-accent-blue)" strokeWidth="1.5" opacity="0.4" />
            <circle cx="1050" cy="300" r="6" stroke="var(--color-accent-blue)" strokeWidth="1.5" opacity="0.4" />
            <path
              d="M 156 300 H 1044"
              className="hero-signal-path"
              stroke="var(--color-accent-blue)"
              strokeWidth="1.5"
              opacity="0.2"
            />
            {/* Ambient pulse glow */}
            <circle cx="150" cy="300" r="12" stroke="var(--color-accent-blue)" strokeWidth="1" opacity="0.1" />
            <circle cx="1050" cy="300" r="12" stroke="var(--color-accent-blue)" strokeWidth="1" opacity="0.1" />
          </svg>
        </div>

        <div className="container relative" style={{ zIndex: 1 }}>
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-10">
            {/* Left: Content */}
            <motion.div
              className="flex-1 text-center lg:text-left"
              initial="hidden"
              animate="visible"
            >
              <motion.h1 variants={fadeInUp} custom={1} style={{ marginBottom: '1.25rem' }}>
                Send files directly, browser to browser —{' '}
                <span className="gradient-text">no upload required</span>
              </motion.h1>

              <motion.p variants={fadeInUp} custom={2} style={{ fontSize: '1.1rem', marginBottom: '2rem', maxWidth: '550px', margin: '0 0 2rem', lineHeight: '1.7', color: 'var(--color-text-muted)' }}>
                FileDrift transfers files directly between devices using WebRTC. Nothing touches a server, so there's no size limit and no wait for uploads to finish. End-to-end encrypted, completely free, no signup needed.
              </motion.p>

              <motion.div variants={fadeInUp} custom={3} className="flex flex-wrap gap-3 justify-center lg:justify-start">
                <a href="#transfer" className="btn btn-primary btn-lg" style={{ textDecoration: 'none' }}>
                  Send Files Now
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12,5 19,12 12,19" />
                  </svg>
                </a>
                <Link to="/how-it-works" className="btn btn-secondary btn-lg" style={{ textDecoration: 'none' }}>
                  How It Works
                </Link>
              </motion.div>
            </motion.div>

            {/* Right: File Transfer Widget */}
            <motion.div
              id="transfer"
              className="flex-shrink-0 w-full lg:w-[42%]"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <FileTransfer />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ Trust Bar ═══ */}
      <section className="section-sm" style={{ paddingTop: 0, paddingBottom: '4rem' }}>
        <div className="container">
          <motion.div
            className="trust-bar"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            {trustItems.map((item) => (
              <div key={item.label} className="trust-item">
                <span style={{ fontSize: '1rem', color: 'var(--color-accent-blue)' }}>{item.icon}</span>
                <span style={{ color: 'var(--color-text-primary)' }}>{item.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ How It Works (3 Steps, No numbers) ═══ */}
      <section className="section" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <span className="section-label">Direct Connection</span>
            <h2 className="section-title">How FileDrift works</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Files travel directly from browser to browser.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                className="card text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <div style={{ color: 'var(--color-accent-blue)', marginBottom: '1.25rem', display: 'flex', justifyContent: 'center' }}>
                  {step.icon}
                </div>
                <h3 style={{ marginBottom: '0.5rem', fontSize: '1.15rem', color: 'var(--color-text-primary)' }}>{step.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: '1.6' }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center" style={{ marginTop: '2.5rem' }}>
            <Link to="/how-it-works" className="btn btn-secondary" style={{ textDecoration: 'none' }}>
              Learn More About Our Technology →
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ Why P2P is Faster ═══ */}
      <section className="section">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="section-label">Signal Speed</span>
              <h2 className="section-title">Why peer-to-peer is faster</h2>
              <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
                Cloud services like WeTransfer upload your file to a server, then the recipient downloads it — doubling the transfer time. FileDrift skips the server entirely.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {/* Cloud path */}
                <div className="card-flat">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <span className="badge" style={{ background: 'transparent', borderColor: 'var(--color-border)', color: 'var(--color-text-dimmed)' }}>Cloud Path</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-text-dimmed)', fontFamily: 'var(--font-mono)' }}>Upload + Download</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                    <span>You</span>
                    <span style={{ color: 'var(--color-text-dimmed)' }}>→</span>
                    <span style={{ color: 'var(--color-text-dimmed)' }}>Server</span>
                    <span style={{ color: 'var(--color-text-dimmed)' }}>→</span>
                    <span>Them</span>
                  </div>
                  <p style={{ fontSize: '0.75rem', marginTop: '0.5rem', color: 'var(--color-text-dimmed)', fontFamily: 'var(--font-mono)' }}>
                    ⏱ 2x transfer latency
                  </p>
                </div>

                {/* P2P path */}
                <div className="card-flat" style={{ borderColor: 'var(--color-accent-blue-border)', background: 'rgba(59, 139, 212, 0.02)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <span className="badge" style={{ background: 'rgba(59, 139, 212, 0.1)', borderColor: 'var(--color-accent-blue-border)', color: 'var(--color-accent-blue)' }}>P2P Direct</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-accent-blue)', fontFamily: 'var(--font-mono)' }}>Device-to-Device</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--color-text-primary)' }}>
                    <span>You</span>
                    <span style={{ color: 'var(--color-accent-blue)', fontWeight: 600 }}>→ encrypted signal →</span>
                    <span>Them</span>
                  </div>
                  <p style={{ fontSize: '0.75rem', marginTop: '0.5rem', color: 'var(--color-accent-blue)', fontFamily: 'var(--font-mono)' }}>
                    ⚡ 1x transfer latency (Max LAN speed locally)
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '0', unit: ' bytes', label: 'Stored on servers' },
                  { value: 'Unlimited', unit: '', label: 'File size limit' },
                  { value: '100+', unit: ' Mbps', label: 'LAN transfer speed' },
                  { value: 'Near-0', unit: '', label: 'Queue delay' },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    className="card text-center"
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.4 }}
                  >
                    <div className="font-mono" style={{ fontSize: '1.75rem', fontWeight: 600, color: 'var(--color-accent-blue)' }}>
                      {stat.value}
                      <span style={{ fontSize: '0.8rem', fontWeight: 500 }}>{stat.unit}</span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ Comparisons Teaser ═══ */}
      <section className="section" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <span className="section-label">Comparisons</span>
            <h2 className="section-title">See how FileDrift compares</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'WeTransfer', path: '/vs/wetransfer', tagline: '2GB limit vs unlimited' },
              { name: 'Google Drive', path: '/vs/google-drive', tagline: 'No Google account needed' },
              { name: 'Send Anywhere', path: '/vs/send-anywhere', tagline: 'No app install required' },
            ].map((comp, i) => (
              <motion.div
                key={comp.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link to={comp.path} className="card block" style={{ textDecoration: 'none', textAlign: 'center' }}>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '0.4rem', color: 'var(--color-text-primary)' }}>FileDrift vs {comp.name}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>{comp.tagline}</p>
                  <span style={{ color: 'var(--color-accent-blue)', fontWeight: 600, fontSize: '0.85rem', marginTop: '0.75rem', display: 'inline-block' }}>
                    Compare →
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FAQ Section ═══ */}
      <section className="section">
        <div className="container-narrow">
          <div className="text-center" style={{ marginBottom: '2.5rem' }}>
            <span className="section-label">FAQ</span>
            <h2 className="section-title">Frequently asked questions</h2>
          </div>
          <FAQAccordion items={homeFAQs} />
          <div className="text-center" style={{ marginTop: '2rem' }}>
            <Link to="/faq" className="btn btn-secondary" style={{ textDecoration: 'none' }}>
              View All FAQs →
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ CTA Section ═══ */}
      <section className="section" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)' }}>
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 style={{ color: 'var(--color-text-primary)', marginBottom: '0.75rem' }}>
              Ready to send files the fast way?
            </h2>
            <p style={{ color: 'var(--color-text-muted)', maxWidth: '500px', margin: '0 auto 1.75rem', fontSize: '1rem' }}>
              No signup. No upload. No limits. Just open and share.
            </p>
            <a href="#transfer" className="btn btn-primary btn-lg" style={{ textDecoration: 'none' }}
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            >
              Start Transferring Files
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12,5 19,12 12,19" />
              </svg>
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
