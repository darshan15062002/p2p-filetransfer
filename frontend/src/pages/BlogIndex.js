import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import { blogPostsList } from '../data/blogData';

const BlogIndex = () => {
  return (
    <>
      <SEO
        title="FileDrift Blog — File Sharing Guides, Security Tips & WebRTC Explained"
        description="Learn about peer-to-peer file sharing, WebRTC technology, file transfer security, and how to share files faster. Guides and insights from the FileDrift team."
        canonical="https://filedrift.app/blog"
      />

      {/* Hero */}
      <section className="section" style={{ paddingBottom: '2rem' }}>
        <div className="container text-center">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
            <h1 style={{ color: 'var(--color-text-primary)' }}>Blog</h1>
            <p style={{ fontSize: '1.1rem', margin: '1rem auto 0', maxWidth: '550px', color: 'var(--color-text-muted)' }}>
              Guides, insights, and technical deep-dives on file sharing, privacy, and WebRTC.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="section" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)', paddingTop: '2.5rem' }}>
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPostsList.map((post, i) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link to={`/blog/${post.slug}`} className="blog-card" style={{ textDecoration: 'none', height: '100%' }}>
                  {/* Subtle color highlight bar using Signal Blue */}
                  <div style={{
                    height: '2px',
                    background: 'var(--color-accent-blue)',
                    opacity: 0.8
                  }} />
                  <div className="blog-card-body">
                    <span className="blog-card-category">{post.category}</span>
                    <h2 className="blog-card-title">{post.title}</h2>
                    <p className="blog-card-excerpt">{post.description}</p>
                    <div className="blog-card-meta">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)' }}>
        <div className="container text-center">
          <h2 style={{ color: 'var(--color-text-primary)', marginBottom: '1rem' }}>
            Ready to share files the fast way?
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

export default BlogIndex;
