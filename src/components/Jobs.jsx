import React, { useState } from 'react';
import { Briefcase, MapPin, DollarSign, Bookmark, Share2, Sparkles, Filter, X } from 'lucide-react';

export default function Jobs({ 
  jobs, 
  onApplySuccess, 
  onSaveJob, 
  savedJobs, 
  searchFilters, 
  resetSearchFilters 
}) {
  const [categoryFilter, setCategoryFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);

  // Apply filters from sidebar + hero search
  const filteredJobs = jobs.filter(job => {
    // Hero Role Filter
    if (searchFilters.role && !job.title.toLowerCase().includes(searchFilters.role.toLowerCase()) && !job.company.toLowerCase().includes(searchFilters.role.toLowerCase())) {
      return false;
    }
    // Hero Location Filter
    if (searchFilters.location && !job.location.toLowerCase().includes(searchFilters.location.toLowerCase())) {
      return false;
    }
    // Category Filter
    if (categoryFilter && job.category !== categoryFilter) {
      return false;
    }
    // Job Type Filter (Remote/Hybrid/On-site)
    if (typeFilter && job.type !== typeFilter) {
      return false;
    }
    return true;
  });

  return (
    <section style={{ padding: '40px 0' }}>
      <div className="container">
        
        {/* Active Hero Search Indicators */}
        {(searchFilters.role || searchFilters.location || searchFilters.salary || searchFilters.experience) && (
          <div className="glass-panel" style={{ padding: '12px 20px', borderRadius: '12px', marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: '600' }}>Active Filters:</span>
              {searchFilters.role && <span className="badge badge-purple">Role: {searchFilters.role}</span>}
              {searchFilters.location && <span className="badge badge-blue">Location: {searchFilters.location}</span>}
              {searchFilters.salary && <span className="badge badge-cyan">Salary: &gt;={searchFilters.salary}</span>}
            </div>
            <button 
              onClick={resetSearchFilters}
              style={{ background: 'none', border: 'none', color: 'var(--accent-purple)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem' }}
            >
              <X size={14} /> Clear Search
            </button>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '32px', alignItems: 'start' }}>
          
          {/* Filters Sidebar */}
          <aside className="glass-panel" style={{ padding: '24px', borderRadius: '16px', position: 'sticky', top: '100px' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Filter size={16} /> Filters
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Category Filter */}
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '8px' }}>Category</label>
                <select 
                  value={categoryFilter} 
                  onChange={(e) => setCategoryFilter(e.target.value)} 
                  className="input-field"
                  style={{ fontSize: '0.8rem', padding: '8px' }}
                >
                  <option value="">All Categories</option>
                  <option value="Software Engineering">Software Engineering</option>
                  <option value="AI & Data Science">AI & Data Science</option>
                  <option value="Design">Product Design</option>
                  <option value="Marketing">Marketing</option>
                </select>
              </div>

              {/* Type Filter */}
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '8px' }}>Workspace</label>
                <select 
                  value={typeFilter} 
                  onChange={(e) => setTypeFilter(e.target.value)} 
                  className="input-field"
                  style={{ fontSize: '0.8rem', padding: '8px' }}
                >
                  <option value="">All Types</option>
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="On-site">On-site</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Listings List */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Showing <strong>{filteredJobs.length}</strong> jobs
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {filteredJobs.map((job) => {
                const isSaved = savedJobs.includes(job.id);
                return (
                  <div 
                    key={job.id} 
                    className="glass-panel glass-panel-hover" 
                    style={{ padding: '24px', position: 'relative' }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '16px' }}>
                      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                        <div style={{ fontSize: '2.5rem', width: '56px', height: '56px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)' }}>
                          {job.logo}
                        </div>
                        <div>
                          <h3 
                            onClick={() => setSelectedJob(job)}
                            style={{ fontSize: '1.2rem', fontWeight: '600', cursor: 'pointer', textDecoration: 'hover underline' }}
                          >
                            {job.title}
                          </h3>
                          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{job.company}</span>
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button 
                          onClick={() => onSaveJob(job.id)}
                          className="btn btn-secondary" 
                          style={{ padding: '8px', borderRadius: '8px', color: isSaved ? 'var(--accent-purple)' : 'inherit' }}
                        >
                          <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} />
                        </button>
                        <button 
                          onClick={() => onApplySuccess(job)}
                          className="btn btn-primary" 
                          style={{ padding: '8px 16px', fontSize: '0.8rem' }}
                        >
                          Quick Apply
                        </button>
                      </div>
                    </div>

                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '16px' }}>
                      {job.description}
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <span className="badge badge-purple">{job.type}</span>
                        <span className="badge badge-blue">{job.location}</span>
                        {job.skills.slice(0, 3).map(skill => (
                          <span key={skill} className="badge badge-cyan" style={{ opacity: 0.8 }}>{skill}</span>
                        ))}
                      </div>
                      <span style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--accent-purple)' }}>{job.salary}</span>
                    </div>
                  </div>
                );
              })}

              {filteredJobs.length === 0 && (
                <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-secondary)' }}>
                  No open roles found matching the specified parameters.
                </div>
              )}
            </div>
          </div>

        </div>

      </div>

      {/* Details Modal */}
      {selectedJob && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(8px)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px'
        }}>
          <div className="glass-panel" style={{ width: '100%', maxWidth: '640px', padding: '32px', position: 'relative' }}>
            <button 
              onClick={() => setSelectedJob(null)}
              style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
            >
              <X size={22} />
            </button>

            <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '24px' }}>
              <div style={{ fontSize: '3rem' }}>{selectedJob.logo}</div>
              <div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>{selectedJob.title}</h2>
                <p style={{ color: 'var(--text-secondary)' }}>{selectedJob.company} • {selectedJob.location}</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
              <span className="badge badge-purple">{selectedJob.type}</span>
              <span className="badge badge-blue">{selectedJob.category}</span>
              <span className="badge badge-cyan">{selectedJob.experience}</span>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ fontSize: '0.95rem', fontWeight: '600', marginBottom: '8px' }}>Job Description</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>{selectedJob.description}</p>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ fontSize: '0.95rem', fontWeight: '600', marginBottom: '8px' }}>Required Technical Skills</h4>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {selectedJob.skills.map(skill => (
                  <span key={skill} className="badge badge-purple">{skill}</span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '20px' }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block' }}>Salary Range</span>
                <span style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--accent-cyan)' }}>{selectedJob.salary}</span>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button 
                  onClick={() => onSaveJob(selectedJob.id)} 
                  className="btn btn-secondary"
                >
                  {savedJobs.includes(selectedJob.id) ? 'Saved' : 'Save Opening'}
                </button>
                <button 
                  onClick={() => {
                    onApplySuccess(selectedJob);
                    setSelectedJob(null);
                  }} 
                  className="btn btn-primary"
                >
                  Quick Apply
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
