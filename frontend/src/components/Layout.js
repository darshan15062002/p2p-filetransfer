import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'How It Works', path: '/how-it-works' },
  {
    label: 'Features', path: '/features/no-file-size-limit', children: [
      { label: 'No File Size Limit', path: '/features/no-file-size-limit' },
      { label: 'End-to-End Encryption', path: '/features/end-to-end-encryption' },
      { label: 'No Signup Required', path: '/features/no-signup-required' },
    ]
  },
  {
    label: 'Use Cases', path: '/use-cases/send-large-video-files', children: [
      { label: 'Send Large Video Files', path: '/use-cases/send-large-video-files' },
      { label: 'Share on Local Network', path: '/use-cases/share-files-on-local-network' },
      { label: 'Transfer Between Devices', path: '/use-cases/transfer-files-between-devices' },
      { label: 'No Account Needed', path: '/use-cases/send-files-without-account' },
    ]
  },
  {
    label: 'Compare', path: '/vs/wetransfer', children: [
      { label: 'vs WeTransfer', path: '/vs/wetransfer' },
      { label: 'vs Google Drive', path: '/vs/google-drive' },
      { label: 'vs Send Anywhere', path: '/vs/send-anywhere' },
    ]
  },
  { label: 'Security', path: '/security' },
  { label: 'Blog', path: '/blog' },
];

const footerSections = [
  {
    title: 'Product',
    links: [
      { label: 'How It Works', path: '/how-it-works' },
      { label: 'Security', path: '/security' },
      { label: 'FAQ', path: '/faq' },
    ],
  },
  {
    title: 'Features',
    links: [
      { label: 'No File Size Limit', path: '/features/no-file-size-limit' },
      { label: 'End-to-End Encryption', path: '/features/end-to-end-encryption' },
      { label: 'No Signup Required', path: '/features/no-signup-required' },
    ],
  },
  {
    title: 'Use Cases',
    links: [
      { label: 'Send Large Video Files', path: '/use-cases/send-large-video-files' },
      { label: 'Share on Local Network', path: '/use-cases/share-files-on-local-network' },
      { label: 'Transfer Between Devices', path: '/use-cases/transfer-files-between-devices' },
      { label: 'Send Without Account', path: '/use-cases/send-files-without-account' },
    ],
  },
  {
    title: 'Compare',
    links: [
      { label: 'FileDrift vs WeTransfer', path: '/vs/wetransfer' },
      { label: 'FileDrift vs Google Drive', path: '/vs/google-drive' },
      { label: 'FileDrift vs Send Anywhere', path: '/vs/send-anywhere' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', path: '/blog' },
      { label: 'What is WebRTC?', path: '/blog/what-is-webrtc' },
      { label: 'P2P vs Cloud', path: '/blog/p2p-vs-cloud-file-sharing' },
      { label: 'Is File Sharing Safe?', path: '/blog/is-file-sharing-safe' },
    ],
  },
];

const Layout = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--color-bg)' }}>
      {/* ─── Navbar ─── */}
      <nav
        className="sticky top-0 z-50"
        style={{
          background: 'rgba(20, 23, 26, 0.92)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <div className="container flex items-center justify-between" style={{ height: '72px' }}>
          {/* Logo */}
          <Link to="/" className="flex items-center  justify-center gap-2 no-underline" style={{ textDecoration: 'none' }}>
            <img
              src="/filedriftlogo.webp"
              alt="FileDrift logo"
              style={{
                width: "200px",
                height: "60px",
                objectFit: "cover",
              }}
            />
            {/* <span
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.35rem',
                fontWeight: '700',
                color: 'var(--color-text-primary)',
                letterSpacing: '-0.02em',
              }}
            >
              FileDrift
            </span> */}
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center" style={{ gap: '0.25rem' }}>
            {navLinks.map((link) => (
              <div
                key={link.path}
                className="relative"
                onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  to={link.path}
                  className="flex items-center gap-1 no-underline"
                  style={{
                    padding: '0.5rem 0.85rem',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.9rem',
                    fontWeight: '500',
                    color: isActive(link.path) ? 'var(--color-accent-blue)' : 'var(--color-text-muted)',
                    background: isActive(link.path) ? 'rgba(59, 139, 212, 0.08)' : 'transparent',
                    transition: 'all var(--transition-fast)',
                    textDecoration: 'none',
                  }}
                >
                  {link.label}
                  {link.children && (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M3 4.5L6 7.5L9 4.5" />
                    </svg>
                  )}
                </Link>

                {/* Dropdown */}
                {link.children && activeDropdown === link.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    style={{
                      position: 'absolute',
                      top: '100%',
                      left: '0',
                      minWidth: '220px',
                      padding: '0.5rem',
                      background: 'var(--color-surface)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-sm)',
                      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
                      zIndex: 50,
                    }}
                  >
                    {link.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className="block no-underline"
                        style={{
                          padding: '0.6rem 0.85rem',
                          borderRadius: 'var(--radius-sm)',
                          fontSize: '0.9rem',
                          fontWeight: '500',
                          color: isActive(child.path) ? 'var(--color-accent-blue)' : 'var(--color-text-muted)',
                          background: isActive(child.path) ? 'rgba(59, 139, 212, 0.08)' : 'transparent',
                          transition: 'all var(--transition-fast)',
                          textDecoration: 'none',
                        }}
                        onMouseEnter={(e) => {
                          if (!isActive(child.path)) e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                        }}
                        onMouseLeave={(e) => {
                          if (!isActive(child.path)) e.currentTarget.style.background = 'transparent';
                        }}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link to="/" className="btn btn-primary hidden sm:inline-flex" style={{ textDecoration: 'none', fontSize: '0.85rem', padding: '0.6rem 1.25rem' }}>
              Send Files Now
            </Link>
            <button
              className="lg:hidden flex items-center justify-center"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--color-border)',
                background: 'var(--color-surface)',
                cursor: 'pointer',
                color: 'var(--color-text-primary)',
              }}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden overflow-hidden"
              style={{
                borderTop: '1px solid var(--color-border)',
                background: 'var(--color-surface)',
              }}
            >
              <div style={{ padding: '1rem 1.5rem' }}>
                {navLinks.map((link) => (
                  <div key={link.path}>
                    <Link
                      to={link.path}
                      className="block no-underline"
                      onClick={() => setMobileMenuOpen(false)}
                      style={{
                        padding: '0.75rem 0',
                        fontSize: '1rem',
                        fontWeight: '500',
                        color: isActive(link.path) ? 'var(--color-accent-blue)' : 'var(--color-text-primary)',
                        borderBottom: '1px solid var(--color-border)',
                        textDecoration: 'none',
                      }}
                    >
                      {link.label}
                    </Link>
                    {link.children && (
                      <div style={{ paddingLeft: '1rem' }}>
                        {link.children.map((child) => (
                          <Link
                            key={child.path}
                            to={child.path}
                            className="block no-underline"
                            onClick={() => setMobileMenuOpen(false)}
                            style={{
                              padding: '0.5rem 0',
                              fontSize: '0.9rem',
                              color: 'var(--color-text-muted)',
                              textDecoration: 'none',
                            }}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <Link
                  to="/"
                  className="btn btn-primary w-full mt-4"
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ textDecoration: 'none', display: 'flex', justifyContent: 'center' }}
                >
                  Send Files Now
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ─── Main Content ─── */}
      <main className="flex-1">
        {children}
      </main>

      {/* ─── Footer ─── */}
      <footer
        style={{
          background: 'var(--color-surface)',
          color: 'var(--color-text-muted)',
          paddingTop: '4rem',
          paddingBottom: '2rem',
          borderTop: '1px solid var(--color-border)',
        }}
      >
        <div className="container">
          {/* Footer Grid */}
          <div
            className="grid gap-8"
            style={{
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              marginBottom: '3rem',
            }}
          >
            {/* Brand Column */}
            <div style={{ gridColumn: 'span 1' }}>
              <Link to="/" className="flex items-center gap-2 no-underline" style={{ textDecoration: 'none', marginBottom: '1rem', display: 'inline-flex' }}>
                <img
                  src="/filedriftlogo.webp"
                  alt="FileDrift logo"
                  style={{
                    width: "200px",
                    height: "60px",
                    objectFit: "cover",
                  }}
                />
                {/* <span
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.2rem',
                    fontWeight: '700',
                    color: 'var(--color-text-primary)',
                  }}
                >
                  FileDrift
                </span> */}
              </Link>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: '1.6', maxWidth: '220px' }}>
                Browser-to-browser file sharing. No upload, no cloud, no limits. Powered by WebRTC.
              </p>
              {/* Trust badge */}
              <Link
                to="/security"
                className="inline-flex items-center gap-1.5 no-underline"
                style={{
                  marginTop: '1rem',
                  padding: '0.35rem 0.75rem',
                  background: 'rgba(59, 139, 212, 0.1)',
                  border: '1px solid var(--color-accent-blue-border)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.75rem',
                  fontWeight: '500',
                  color: 'var(--color-accent-blue)',
                  textDecoration: 'none',
                }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                End-to-End Encrypted
              </Link>
            </div>

            {/* Link Columns */}
            {footerSections.map((section) => (
              <div key={section.title}>
                <h4
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.8rem',
                    fontWeight: '700',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--color-text-primary)',
                    marginBottom: '1rem',
                  }}
                >
                  {section.title}
                </h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {section.links.map((link) => (
                    <li key={link.path} style={{ marginBottom: '0.5rem' }}>
                      <Link
                        to={link.path}
                        className="no-underline"
                        style={{
                          fontSize: '0.87rem',
                          color: 'var(--color-text-muted)',
                          transition: 'color var(--transition-fast)',
                          textDecoration: 'none',
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-accent-blue)'}
                        onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-muted)'}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div
            className="flex flex-wrap items-center justify-between gap-4"
            style={{
              paddingTop: '2rem',
              borderTop: '1px solid var(--color-border)',
            }}
          >
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-dimmed)', margin: 0 }}>
              © {new Date().getFullYear()} FileDrift. Files never touch our servers.
            </p>
            <div className="flex items-center gap-4">
              <Link
                to="/security"
                className="no-underline"
                style={{ fontSize: '0.8rem', color: 'var(--color-text-dimmed)', textDecoration: 'none' }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-accent-blue)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-dimmed)'}
              >
                Security
              </Link>
              <Link
                to="/faq"
                className="no-underline"
                style={{ fontSize: '0.8rem', color: 'var(--color-text-dimmed)', textDecoration: 'none' }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-accent-blue)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-dimmed)'}
              >
                FAQ
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
