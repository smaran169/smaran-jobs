import React, { useState } from 'react';
import { Sun, Moon, Bell, Briefcase, User, Sparkles } from 'lucide-react';

export default function Header({ 
  currentTab, 
  setCurrentTab, 
  theme, 
  toggleTheme, 
  role, 
  toggleRole,
  notifications,
  clearNotifications
}) {
  const [showNotify, setShowNotify] = useState(false);

  const mainNavs = [
    { id: 'home', label: 'Home' },
    { id: 'jobs', label: 'Explore Jobs' },
    { id: 'features', label: 'AI Labs' },
    { id: 'dashboard', label: role === 'candidate' ? 'My Dashboard' : 'Recruit Hub' },
    { id: 'blog', label: 'Career Hub' },
    { id: 'pricing', label: 'Pricing' }
  ];

  return (
    <header className="glass-header">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '76px' }}>
        
        {/* Brand Logo */}
        <div 
          onClick={() => setCurrentTab('home')} 
          style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
        >
          <div style={{
            background: 'var(--primary-glow)',
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--neon-glow)'
          }}>
            <Sparkles size={22} color="#fff" />
          </div>
          <span style={{ fontSize: '1.4rem', fontWeight: '800', letterSpacing: '0.5px' }}>
            Smaran<span style={{ color: 'var(--accent-cyan)' }}>Jobs</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav style={{ display: 'flex', gap: '6px' }}>
          {mainNavs.map((nav) => (
            <button
              key={nav.id}
              onClick={() => setCurrentTab(nav.id)}
              style={{
                background: currentTab === nav.id ? 'rgba(139, 92, 246, 0.12)' : 'transparent',
                color: currentTab === nav.id ? 'var(--accent-purple)' : 'var(--text-secondary)',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: currentTab === nav.id ? '600' : '400',
                transition: 'all 0.2s',
                fontSize: '0.9rem'
              }}
            >
              {nav.label}
            </button>
          ))}
        </nav>

        {/* Right side controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          
          {/* Notification Center */}
          <div style={{ position: 'relative' }}>
            <button 
              onClick={() => setShowNotify(!showNotify)}
              className="btn btn-secondary" 
              style={{ padding: '8px', borderRadius: '50%', position: 'relative' }}
            >
              <Bell size={18} />
              {notifications.length > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-2px',
                  right: '-2px',
                  background: 'var(--danger)',
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%'
                }} />
              )}
            </button>

            {showNotify && (
              <div className="glass-panel" style={{
                position: 'absolute',
                top: '46px',
                right: '0',
                width: '300px',
                padding: '16px',
                zIndex: 200,
                maxHeight: '350px',
                overflowY: 'auto'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: '600' }}>Notifications</h4>
                  {notifications.length > 0 && (
                    <button 
                      onClick={clearNotifications}
                      style={{ background: 'none', border: 'none', color: 'var(--accent-purple)', fontSize: '0.75rem', cursor: 'pointer' }}
                    >
                      Clear All
                    </button>
                  )}
                </div>
                {notifications.length === 0 ? (
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textAlign: 'center', padding: '12px 0' }}>
                    No new alerts
                  </p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {notifications.map((notif, index) => (
                      <div key={index} style={{
                        padding: '10px',
                        background: 'rgba(255, 255, 255, 0.03)',
                        borderRadius: '8px',
                        fontSize: '0.8rem',
                        borderLeft: '3px solid var(--accent-purple)'
                      }}>
                        {notif}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme}
            className="btn btn-secondary" 
            style={{ padding: '8px', borderRadius: '50%' }}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Role switcher (Candidate / Employer) */}
          <button 
            onClick={toggleRole}
            className="btn btn-primary"
            style={{
              padding: '8px 16px',
              fontSize: '0.85rem',
              display: 'flex',
              gap: '6px',
              background: role === 'candidate' ? 'var(--btn-primary)' : 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)'
            }}
          >
            {role === 'candidate' ? (
              <>
                <User size={16} />
                Candidate Mode
              </>
            ) : (
              <>
                <Briefcase size={16} />
                Employer Mode
              </>
            )}
          </button>
        </div>

      </div>
    </header>
  );
}
