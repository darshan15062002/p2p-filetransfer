import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import InternalLinks from '../components/InternalLinks';
import { blogPosts } from '../data/blogData';

const BlogPost = () => {
  const { slug } = useParams();
  const post = blogPosts[slug];

  if (!post) return <Navigate to="/blog" replace />;

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.description,
    "author": { "@type": "Organization", "name": "FileDrift" },
    "datePublished": post.date,
    "publisher": {
      "@type": "Organization",
      "name": "FileDrift",
      "url": "https://filedrift.app",
    },
    "mainEntityOfPage": `https://filedrift.app/blog/${post.slug}`,
  };

  // Parse markdown-style content into sections
  const renderContent = (content) => {
    const lines = content.trim().split('\n');
    const elements = [];
    let currentList = [];
    let listType = null;

    const flushList = () => {
      if (currentList.length > 0) {
        if (listType === 'ul') {
          elements.push(
            <ul key={`list-${elements.length}`} style={{ paddingLeft: '1.5rem', marginBottom: '1.25rem', color: 'var(--color-bark-light)' }}>
              {currentList.map((item, i) => <li key={i} style={{ marginBottom: '0.5rem', lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: item }} />)}
            </ul>
          );
        } else {
          elements.push(
            <ol key={`list-${elements.length}`} style={{ paddingLeft: '1.5rem', marginBottom: '1.25rem', color: 'var(--color-bark-light)' }}>
              {currentList.map((item, i) => <li key={i} style={{ marginBottom: '0.5rem', lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: item }} />)}
            </ol>
          );
        }
        currentList = [];
        listType = null;
      }
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) {
        flushList();
        continue;
      }

      if (line.startsWith('## ')) {
        flushList();
        elements.push(
          <h2 key={`h2-${i}`} style={{ marginTop: '2.5rem', marginBottom: '1rem', fontSize: '1.6rem' }}>
            {line.slice(3)}
          </h2>
        );
      } else if (line.startsWith('### ')) {
        flushList();
        elements.push(
          <h3 key={`h3-${i}`} style={{ marginTop: '2rem', marginBottom: '0.75rem', fontSize: '1.25rem' }}>
            {line.slice(4)}
          </h3>
        );
      } else if (line.startsWith('- **') || line.startsWith('- ')) {
        const text = line.slice(2)
          .replace(/\*\*([^*]+)\*\*/g, '<strong style="color:var(--color-bark)">$1</strong>');
        listType = 'ul';
        currentList.push(text);
      } else if (/^\d+\.\s/.test(line)) {
        const text = line.replace(/^\d+\.\s/, '')
          .replace(/\*\*([^*]+)\*\*/g, '<strong style="color:var(--color-bark)">$1</strong>');
        listType = 'ol';
        currentList.push(text);
      } else {
        flushList();
        const html = line
          .replace(/\*\*([^*]+)\*\*/g, '<strong style="color:var(--color-bark)">$1</strong>')
          .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" style="color:var(--color-forest-dark);text-decoration:underline;text-decoration-color:rgba(29,158,117,0.3);text-underline-offset:3px">$1</a>');
        elements.push(
          <p key={`p-${i}`} style={{ marginBottom: '1.25rem', lineHeight: 1.8, color: 'var(--color-bark-light)', maxWidth: 'none' }} dangerouslySetInnerHTML={{ __html: html }} />
        );
      }
    }
    flushList();
    return elements;
  };

  return (
    <>
      <SEO
        title={post.title}
        description={post.description}
        canonical={`https://filedrift.app/blog/${post.slug}`}
        schema={schema}
      />

      {/* Article Header */}
      <section className="section" style={{ paddingBottom: '2rem' }}>
        <div className="container-narrow">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Link to="/blog" style={{ textDecoration: 'none', fontSize: '0.9rem', color: 'var(--color-forest-dark)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem', marginBottom: '1.5rem' }}>
              ← Back to Blog
            </Link>
            <span className="badge badge-forest" style={{ marginBottom: '1rem', display: 'inline-flex', marginLeft: '1rem' }}>
              {post.category}
            </span>
            <h1>{post.title}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '1rem', fontSize: '0.9rem', color: 'var(--color-amber)' }}>
              <span>{post.author}</span>
              <span>•</span>
              <span>{post.date}</span>
              <span>•</span>
              <span>{post.readTime}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Body */}
      <section className="section" style={{ background: 'white', paddingTop: '2rem' }}>
        <div className="container-narrow">
          <article className="prose">
            {renderContent(post.content)}
          </article>
        </div>
      </section>

      {/* Related Links */}
      <section className="section">
        <div className="container-narrow">
          <InternalLinks
            title="Related Reading"
            links={post.relatedLinks}
          />
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm" style={{ background: 'var(--color-bark)', color: 'var(--color-parchment)' }}>
        <div className="container text-center">
          <h2 style={{ color: 'var(--color-parchment)', marginBottom: '1rem' }}>
            Try FileDrift
          </h2>
          <p style={{ color: 'rgba(253,246,227,0.7)', marginBottom: '1.5rem' }}>
            Everything you just read about — in action. No signup needed.
          </p>
          <Link to="/" className="btn btn-primary btn-lg" style={{ textDecoration: 'none' }}>
            Send Files Now →
          </Link>
        </div>
      </section>
    </>
  );
};

export default BlogPost;
