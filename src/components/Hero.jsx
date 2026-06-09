import React, { useState } from 'react';
import { Search, MapPin, DollarSign, Briefcase, TrendingUp, Sparkles, Star } from 'lucide-react';
import { initialJobs } from '../mockData';

export default function Hero({ onSearchSubmit, onSelectJob }) {
  const [role, setRole] = useState('');
  const [location, setLocation] = useState('');
  const [salary, setSalary] = useState('');
  const [experience, setExperience] = useState('');

  const stats = [
    { value: '18,500+', label: 'Active Openings' },
    { value: '420+', label: 'Hiring Companies' },
    { value: '98.4%', label: 'Successful Placements' }
  ];

  const trendingJobs = initialJobs.filter(j => j.featured);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearchSubmit({ role, location, salary, experience });
  };

  return (
    <section style={{ padding: '60px 0 20px 0', position: 'relative' }}>
      <div className="container">
        
        {/* Core Hero Headline & Animated Intro */}
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(139, 92, 246, 0.08)',
            border: '1px solid rgba(139, 92, 246, 0.2)',
            padding: '6px 16px',
            borderRadius: '30px',
            marginBottom: '24px',
            fontSize: '0.85rem',
            color: 'var(--accent-purple)',
            fontWeight: '600'
          }}>
            <Sparkles size={14} />
            AI-Driven Career Pathways
          </div>
          <h1 style={{
            fontSize: '3.6rem',
            fontWeight: '800',
            lineHeight: '1.2',
            marginBottom: '20px',
            letterSpacing: '-1px'
          }}>
            Find Your <span className="text-gradient">Dream Career</span><br />
            in Minutes
          </h1>
          <p style={{
            maxWidth: '650px',
            margin: '0 auto',
            color: 'var(--text-secondary)',
            fontSize: '1.1rem',
            lineHeight: '1.6'
          }}>
            CareerVerse aligns your technical capabilities with global companies using next-gen predictive algorithms and resume intelligence.
          </p>
        </div>

        {/* Smart AI Search Bar */}
        <form 
          onSubmit={handleSubmit}
          className="glass-panel" 
          style={{
            padding: '24px',
            borderRadius: '20px',
            maxWidth: '960px',
            margin: '0 auto 60px auto',
            boxShadow: 'var(--glass-shadow), 0 20px 40px rgba(0, 0, 0, 0.2)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '16px',
            alignItems: 'center'
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--accent-purple)', textTransform: 'uppercase' }}>
              Desired Role
            </label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', color: 'var(--text-secondary)' }} />
              <input 
                type="text" 
                placeholder="Software, Designer..." 
                value={role} 
                onChange={(e) => setRole(e.target.value)}
                className="input-field" 
                style={{ paddingLeft: '36px' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--accent-blue)', textTransform: 'uppercase' }}>
              Location
            </label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <MapPin size={16} style={{ position: 'absolute', left: '12px', color: 'var(--text-secondary)' }} />
              <input 
                type="text" 
                placeholder="City or 'Remote'" 
                value={location} 
                onChange={(e) => setLocation(e.target.value)}
                className="input-field" 
                style={{ paddingLeft: '36px' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--accent-cyan)', textTransform: 'uppercase' }}>
              Salary Floor
            </label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <DollarSign size={16} style={{ position: 'absolute', left: '12px', color: 'var(--text-secondary)' }} />
              <input 
                type="text" 
                placeholder="$100k, $120k..." 
                value={salary} 
                onChange={(e) => setSalary(e.target.value)}
                className="input-field" 
                style={{ paddingLeft: '36px' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
              Experience Level
            </label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <Briefcase size={16} style={{ position: 'absolute', left: '12px', color: 'var(--text-secondary)' }} />
              <select 
                value={experience} 
                onChange={(e) => setExperience(e.target.value)}
                className="input-field" 
                style={{ paddingLeft: '36px', appearance: 'none', cursor: 'pointer' }}
              >
                <option value="">Any Experience</option>
                <option value="Entry Level (0-2 yrs)">Entry Level (0-2 yrs)</option>
                <option value="Mid-level (2+ yrs)">Mid-level (2-5 yrs)</option>
                <option value="Senior (4+ yrs)">Senior (5+ yrs)</option>
              </select>
            </div>
          </div>

          <div style={{ alignSelf: 'end' }}>
            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{ width: '100%', padding: '12px 20px', justifyContent: 'center' }}
            >
              Search Careers
            </button>
          </div>
        </form>

        {/* Interactive Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '24px',
          maxWidth: '800px',
          margin: '0 auto 70px auto',
          textAlign: 'center'
        }}>
          {stats.map((s, idx) => (
            <div key={idx} className="glass-panel" style={{ padding: '20px', borderRadius: '16px' }}>
              <h3 style={{ fontSize: '2.2rem', fontWeight: '800', background: 'var(--primary-glow)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                {s.value}
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Trending Careers Showcase */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrendingUp size={20} color="var(--accent-cyan)" />
              Trending Jobs
            </h3>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Updated hourly</span>
          </div>

          <div className="grid-cols-3">
            {trendingJobs.map((job) => (
              <div 
                key={job.id} 
                className="glass-panel glass-panel-hover" 
                style={{ padding: '24px', position: 'relative', cursor: 'pointer' }}
                onClick={() => onSelectJob(job.id)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <div style={{ fontSize: '2rem' }}>{job.logo}</div>
                  <span className="badge badge-purple" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Star size={10} fill="currentColor" /> Featured
                  </span>
                </div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '6px' }}>{job.title}</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>{job.company}</p>
                
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
                  <span className="badge badge-blue">{job.type}</span>
                  <span className="badge badge-cyan">{job.location}</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
                  <span style={{ fontSize: '0.95rem', fontWeight: '600', color: 'var(--accent-purple)' }}>{job.salary}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{job.posted}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
