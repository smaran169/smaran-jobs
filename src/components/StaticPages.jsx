import React, { useState } from 'react';
import { Mail, ShieldCheck, HelpCircle, FileText, Send } from 'lucide-react';
import { faqs, blogs } from '../mockData';

export function FAQPage() {
  const [openIdx, setOpenIdx] = useState(null);

  const toggleFAQ = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <div style={{ padding: '40px 0' }}>
      <div className="container" style={{ maxWidth: '720px' }}>
        <h2 style={{ fontSize: '1.6rem', fontWeight: '700', marginBottom: '8px', textAlign: 'center' }}>Frequently Asked Questions</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '32px', textAlign: 'center' }}>Everything you need to know about the CareerVerse platform.</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx} className="glass-panel" style={{ padding: '20px', borderRadius: '12px' }}>
                <button
                  onClick={() => toggleFAQ(idx)}
                  style={{
                    background: 'none',
                    border: 'none',
                    width: '100%',
                    textAlign: 'left',
                    color: 'var(--text-primary)',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <HelpCircle size={18} color="var(--accent-cyan)" />
                    {faq.q}
                  </span>
                  <span>{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && (
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginTop: '12px', paddingLeft: '28px' }}>
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function PricingPage({ addNotification }) {
  const plans = [
    { name: "Starter", price: "Free", desc: "For individual job hunters seeking clean resumes.", features: ["5 AI Job Matches/day", "1 Basic Resume Parsing Report", "Public Community Workspace"], accent: false },
    { name: "Pro Elite", price: "$19/mo", desc: "For candidates maximizing application success rates.", features: ["Unlimited AI Job Matching", "Deep Section Keyword Gap Reports", "Verified Badges Assessments", "24/7 AI Mentor Assist"], accent: true },
    { name: "Enterprise Hub", price: "$149/mo", desc: "For corporate recruiters hiring engineering talents.", features: ["Post 10 Active Roles", "Automated ATS Recommendation Feeds", "Applicant Tracking Dashboard Tools", "Team Evaluation Rooms"], accent: false }
  ];

  const handleSubscribe = (planName) => {
    addNotification(`Subscription processed for plan: ${planName}. Simulated transaction successful!`);
  };

  return (
    <div style={{ padding: '40px 0' }}>
      <div className="container">
        <h2 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '8px', textAlign: 'center' }}>Flexible, Transparent Pricing</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '40px', textAlign: 'center' }}>Choose the tier that accelerates your technical development pathway.</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
          {plans.map((p, idx) => (
            <div 
              key={idx} 
              className="glass-panel" 
              style={{
                padding: '32px',
                borderRadius: '20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                border: p.accent ? '2px solid var(--accent-purple)' : '1px solid var(--border-color)',
                boxShadow: p.accent ? 'var(--neon-glow), var(--glass-shadow)' : 'var(--glass-shadow)',
                position: 'relative'
              }}
            >
              {p.accent && (
                <span className="badge badge-purple" style={{ position: 'absolute', top: '-12px', right: '24px', fontSize: '0.7rem' }}>
                  RECOMMENDED
                </span>
              )}
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '6px' }}>{p.name}</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>{p.desc}</p>
                <div style={{ fontSize: '2.2rem', fontWeight: '800', marginBottom: '24px', background: p.accent ? 'var(--primary-glow)' : 'none', WebkitBackgroundClip: p.accent ? 'text' : 'none', WebkitTextFillColor: p.accent ? 'transparent' : 'inherit' }}>
                  {p.price}
                </div>
                
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
                  {p.features.map((f, i) => (
                    <li key={i} style={{ fontSize: '0.82rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <ShieldCheck size={14} color="var(--accent-cyan)" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <button 
                onClick={() => handleSubscribe(p.name)}
                className={`btn ${p.accent ? 'btn-primary' : 'btn-secondary'}`}
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Choose {p.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BlogPage() {
  const [selectedBlog, setSelectedBlog] = useState(null);

  return (
    <div style={{ padding: '40px 0' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        
        {!selectedBlog ? (
          <div>
            <h2 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '8px' }}>Career Hub & Blog</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '32px' }}>Tips, articles, and analyses written by developers and hiring leads.</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {blogs.map((b) => (
                <div 
                  key={b.id} 
                  className="glass-panel glass-panel-hover" 
                  style={{ padding: '24px', cursor: 'pointer' }}
                  onClick={() => setSelectedBlog(b)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <span className="badge badge-purple" style={{ fontSize: '0.7rem' }}>{b.category}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{b.readTime}</span>
                  </div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '8px' }}>{b.title}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '12px' }}>
                    {b.excerpt}
                  </p>
                  <span style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)' }}>Read Article →</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <button 
              onClick={() => setSelectedBlog(null)} 
              className="btn btn-secondary" 
              style={{ marginBottom: '24px', padding: '6px 12px', fontSize: '0.8rem' }}
            >
              ← Back to articles
            </button>

            <article className="glass-panel" style={{ padding: '32px', borderRadius: '16px' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '16px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <span>{selectedBlog.date}</span>
                <span>•</span>
                <span>By {selectedBlog.author}</span>
              </div>
              <h1 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '20px' }}>{selectedBlog.title}</h1>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: '1.7', whiteSpace: 'pre-line' }}>
                {selectedBlog.content}
              </p>
            </article>
          </div>
        )}

      </div>
    </div>
  );
}
