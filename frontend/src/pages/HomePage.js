import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import FileTransfer from '../components/FileTransfer';
import FAQAccordion from '../components/FAQAccordion';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }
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
    num: '1',
    title: 'Select your file',
    desc: 'Drag and drop or browse to choose any file — any type, any size. No upload to a server.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14,2 14,8 20,8" />
      </svg>
    ),
  },
  {
    num: '2',
    title: 'Share the link',
    desc: 'Copy the unique link or scan the QR code. Send it via text, email, or any messaging app.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
  },
  {
    num: '3',
    title: 'Transfer instantly',
    desc: 'The recipient opens the link. Files flow directly between browsers — encrypted, fast, private.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
];

const trustItems = [
  { icon: '🔒', label: 'End-to-End Encrypted' },
  { icon: '∞', label: 'No File Size Limit' },
  { icon: '⚡', label: 'No Account Required' },
  { icon: '🚫', label: 'No Cloud Storage' },
  { icon: '💚', label: 'Open Source' },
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
      <section className="section" style={{ paddingTop: '1rem', paddingBottom: '4rem' }}>
        <div className="container">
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

              <motion.p variants={fadeInUp} custom={2} style={{ fontSize: '1.15rem', marginBottom: '2rem', maxWidth: '550px', margin: '0 0 2rem', lineHeight: '1.8' }}>
                FileDrift transfers files directly between devices using WebRTC. Nothing touches a server, so there's no size limit and no wait for uploads to finish. End-to-end encrypted, completely free, no signup needed.
              </motion.p>

              <motion.div variants={fadeInUp} custom={3} className="flex flex-wrap gap-3 justify-center lg:justify-start">
                <a href="#transfer" className="btn btn-primary btn-lg" style={{ textDecoration: 'none' }}>
                  Send Files Now
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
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
              className="flex-shrink-0 w-full lg:w-2/5"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <FileTransfer />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ Trust Bar ═══ */}
      <section className="section-sm" style={{ paddingTop: 0 }}>
        <div className="container">
          <motion.div
            className="trust-bar"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {trustItems.map((item) => (
              <div key={item.label} className="trust-item">
                <span style={{ fontSize: '1.1rem' }}>{item.icon}</span>
                {item.label}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ How It Works (3 Steps) ═══ */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <span className="section-label">Simple & Fast</span>
            <h2 className="section-title">How FileDrift works</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Three steps. No accounts, no uploads, no waiting.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                className="card text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
              >
                <div className="step-number" style={{ margin: '0 auto 1.25rem' }}>
                  {step.num}
                </div>
                <div style={{ color: 'var(--color-forest-dark)', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                  {step.icon}
                </div>
                <h3 style={{ marginBottom: '0.5rem', fontSize: '1.2rem' }}>{step.title}</h3>
                <p style={{ fontSize: '0.95rem' }}>{step.desc}</p>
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
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="section-label">Speed Advantage</span>
              <h2 className="section-title">Why peer-to-peer is faster</h2>
              <p style={{ marginBottom: '1.5rem' }}>
                Cloud services like WeTransfer upload your file to a server, then the recipient downloads it — doubling the transfer time. FileDrift skips the server entirely.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {/* Cloud path */}
                <div className="card-flat">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                    <span className="badge badge-ember">Cloud Upload</span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--color-bark-light)' }}>WeTransfer, Google Drive</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--color-bark-light)' }}>
                    <span>You</span>
                    <span style={{ color: 'var(--color-ember)' }}>→ upload →</span>
                    <span style={{ fontWeight: 600 }}>Server</span>
                    <span style={{ color: 'var(--color-ember)' }}>→ download →</span>
                    <span>Them</span>
                  </div>
                  <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: 'var(--color-ember)' }}>
                    ⏱ 2x transfer time + server processing
                  </p>
                </div>

                {/* P2P path */}
                <div className="card-flat" style={{ borderColor: 'var(--color-forest-border)', background: 'var(--color-forest-light)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                    <span className="badge badge-forest">P2P Direct</span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--color-bark-light)' }}>FileDrift</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--color-bark-light)' }}>
                    <span>You</span>
                    <span style={{ color: 'var(--color-forest)', fontWeight: 600 }}>→ direct →</span>
                    <span>Them</span>
                  </div>
                  <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: 'var(--color-forest-dark)' }}>
                    ⚡ 1x transfer time, LAN speed on same network
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '0', unit: 'bytes', label: 'Stored on servers', color: 'var(--color-forest)' },
                  { value: '∞', unit: '', label: 'File size limit', color: 'var(--color-ember)' },
                  { value: '100+', unit: 'Mbps', label: 'LAN transfer speed', color: 'var(--color-blue)' },
                  { value: '5s', unit: '', label: 'Setup time', color: 'var(--color-amber)' },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    className="card text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                  >
                    <div style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 700, color: stat.color }}>
                      {stat.value}
                      <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{stat.unit}</span>
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--color-bark-light)', marginTop: '0.25rem' }}>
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
      <section className="section" style={{ background: 'white' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <span className="section-label">Comparisons</span>
            <h2 className="section-title">See how FileDrift compares</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'WeTransfer', path: '/vs/wetransfer', tagline: '2GB limit vs unlimited', icon: '📦' },
              { name: 'Google Drive', path: '/vs/google-drive', tagline: 'No Google account needed', icon: '☁️' },
              { name: 'Send Anywhere', path: '/vs/send-anywhere', tagline: 'No app install required', icon: '📲' },
            ].map((comp, i) => (
              <motion.div
                key={comp.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={comp.path} className="card block" style={{ textDecoration: 'none', textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{comp.icon}</div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>FileDrift vs {comp.name}</h3>
                  <p style={{ fontSize: '0.9rem' }}>{comp.tagline}</p>
                  <span style={{ color: 'var(--color-forest)', fontWeight: 600, fontSize: '0.9rem', marginTop: '0.75rem', display: 'inline-block' }}>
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
            <span className="section-label">Questions</span>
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
      <section className="section" style={{ background: 'var(--color-bark)', color: 'var(--color-parchment)' }}>
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 style={{ color: 'var(--color-parchment)', marginBottom: '1rem' }}>
              Ready to send files the fast way?
            </h2>
            <p style={{ color: 'rgba(253,246,227,0.7)', maxWidth: '500px', margin: '0 auto 2rem', fontSize: '1.1rem' }}>
              No signup. No upload. No limits. Just open and share.
            </p>
            <a href="#transfer" className="btn btn-primary btn-lg" style={{ textDecoration: 'none' }}
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            >
              Start Transferring Files
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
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
