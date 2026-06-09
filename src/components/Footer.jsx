import React from 'react';
import { Sparkles, Heart } from 'lucide-react';

export default function Footer({ setCurrentTab }) {
  return (
    <footer className="glass-panel" style={{
      marginTop: '80px',
      borderLeft: 'none',
      borderRight: 'none',
      borderBottom: 'none',
      borderRadius: '0',
      padding: '48px 0 24px 0',
      background: 'rgba(10, 5, 29, 0.9)'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '40px',
          marginBottom: '40px'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <div style={{
                background: 'var(--primary-glow)',
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Sparkles size={16} color="#fff" />
              </div>
              <span style={{ fontSize: '1.2rem', fontWeight: '800' }}>
                Smaran<span style={{ color: 'var(--accent-cyan)' }}>Jobs</span>
              </span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              The modern, AI-powered career portal connecting top global talent with high-growth futuristic ventures.
            </p>
          </div>

          <div>
            <h5 style={{ fontSize: '0.95rem', fontWeight: '600', marginBottom: '16px' }}>Platform</h5>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <li>
                <button onClick={() => setCurrentTab('jobs')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '0.85rem', cursor: 'pointer' }}>
                  Explore Jobs
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('features')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '0.85rem', cursor: 'pointer' }}>
                  AI Matchmaking
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('pricing')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '0.85rem', cursor: 'pointer' }}>
                  Pricing Plans
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h5 style={{ fontSize: '0.95rem', fontWeight: '600', marginBottom: '16px' }}>Resources</h5>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <li>
                <button onClick={() => setCurrentTab('blog')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '0.85rem', cursor: 'pointer' }}>
                  Blog & Career Tips
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('faq')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '0.85rem', cursor: 'pointer' }}>
                  FAQ Hub
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('contact')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '0.85rem', cursor: 'pointer' }}>
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h5 style={{ fontSize: '0.95rem', fontWeight: '600', marginBottom: '16px' }}>Legal</h5>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <li>
                <button onClick={() => setCurrentTab('privacy')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '0.85rem', cursor: 'pointer' }}>
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('privacy')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: '0.85rem', cursor: 'pointer' }}>
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--border-color)',
          paddingTop: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          fontSize: '0.8rem',
          color: 'var(--text-secondary)'
        }}>
          <span>© 2026 SmaranJobs Inc. All rights reserved.</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            Built with <Heart size={12} color="var(--danger)" fill="var(--danger)" /> for futuristic careers.
          </span>
        </div>
      </div>
    </footer>
  );
}
