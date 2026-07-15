import React from 'react';
import { Link } from 'react-router-dom';

const InternalLinks = ({ links, title = "Learn More" }) => {
  return (
    <div style={{ marginTop: '3rem' }}>
      {title && (
        <h3 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.3rem',
          marginBottom: '1.25rem',
          color: 'var(--color-bark)',
        }}>
          {title}
        </h3>
      )}
      <div className="internal-links">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className="internal-link-card"
          >
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--color-forest-light)',
                border: '1px solid var(--color-forest-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                color: 'var(--color-forest-dark)',
              }}
            >
              {link.icon || '→'}
            </div>
            <div>
              <div style={{ fontWeight: '600', fontSize: '0.95rem', color: 'var(--color-bark)' }}>
                {link.label}
              </div>
              {link.description && (
                <div style={{ fontSize: '0.8rem', color: 'var(--color-bark-light)', marginTop: '2px' }}>
                  {link.description}
                </div>
              )}
            </div>
            <span className="arrow">→</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default InternalLinks;
