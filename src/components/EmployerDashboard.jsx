import React, { useState } from 'react';
import { Briefcase, Users, PlusCircle, CheckCircle, Clock, AlertCircle } from 'lucide-react';

export default function EmployerDashboard({ 
  jobs, 
  onPostJob, 
  applicants, 
  onUpdateApplicantStatus 
}) {
  const [showPostForm, setShowPostForm] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('NeuralFlow Solutions');
  const [salary, setSalary] = useState('$130,000 - $160,000');
  const [location, setLocation] = useState('San Francisco, CA');
  const [type, setType] = useState('Remote');
  const [category, setCategory] = useState('Software Engineering');
  const [experience, setExperience] = useState('Senior (4+ yrs)');
  const [description, setDescription] = useState('');
  const [skills, setSkills] = useState('');

  const stats = [
    { value: jobs.length, label: "Active Jobs Posted", icon: Briefcase, color: "var(--accent-purple)" },
    { value: applicants.length, label: "Total Applicants", icon: Users, color: "var(--accent-cyan)" },
    { value: applicants.filter(a => a.status === 'Interview').length, label: "Interviews Scheduled", icon: Clock, color: "var(--accent-blue)" }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const skillList = skills.split(',').map(s => s.trim()).filter(s => s.length > 0);

    const newJob = {
      title,
      company,
      logo: "⚡",
      salary,
      location,
      type,
      category,
      experience,
      description,
      skills: skillList.length > 0 ? skillList : ["React", "JavaScript"],
      posted: "Just now",
      featured: false
    };

    onPostJob(newJob);
    setShowPostForm(false);
    
    // Clear fields
    setTitle('');
    setDescription('');
    setSkills('');
  };

  const advanceStatus = (appId, currentStatus) => {
    let nextStatus = 'Applied';
    if (currentStatus === 'Applied') nextStatus = 'Review';
    else if (currentStatus === 'Review' || currentStatus === 'Shortlisted') nextStatus = 'Interview';
    else if (currentStatus === 'Interview') nextStatus = 'Offered';
    else nextStatus = 'Offered';

    onUpdateApplicantStatus(appId, nextStatus);
  };

  return (
    <div style={{ padding: '40px 0' }}>
      <div className="container">
        
        {/* Header Summary */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: '700' }}>Employer Recruit Hub</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Overview of active candidate pipelines & open specs.</p>
          </div>
          <button 
            onClick={() => setShowPostForm(!showPostForm)}
            className="btn btn-primary"
            style={{ display: 'flex', gap: '8px' }}
          >
            <PlusCircle size={18} /> {showPostForm ? 'View Pipelines' : 'Post New Opening'}
          </button>
        </div>

        {!showPostForm ? (
          <div>
            {/* Stats Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', marginBottom: '40px' }}>
              {stats.map((s, idx) => {
                const Icon = s.icon;
                return (
                  <div key={idx} className="glass-panel" style={{ padding: '24px', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '12px',
                      background: `rgba(255, 255, 255, 0.03)`,
                      border: `1px solid var(--border-color)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Icon size={24} color={s.color} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.8rem', fontWeight: '800' }}>{s.value}</h3>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{s.label}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Applicant tracking pipelines */}
            <div className="glass-panel" style={{ padding: '32px', borderRadius: '20px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '24px' }}>Applicant Tracking System (ATS)</h3>
              
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase' }}>
                      <th style={{ padding: '12px 16px' }}>Candidate</th>
                      <th style={{ padding: '12px 16px' }}>Applied Role</th>
                      <th style={{ padding: '12px 16px' }}>Resume score</th>
                      <th style={{ padding: '12px 16px' }}>Status</th>
                      <th style={{ padding: '12px 16px', textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {applicants.map((app) => (
                      <tr key={app.id} style={{ borderBottom: '1px solid var(--border-color)', fontSize: '0.85rem' }}>
                        <td style={{ padding: '16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <img src={app.avatar} alt={app.candidateName} style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
                            <div>
                              <div style={{ fontWeight: '600' }}>{app.candidateName}</div>
                              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{app.candidateEmail}</div>
                            </div>
                          </div>
                        </td>
                        <td style={{ padding: '16px' }}>{app.appliedRole}</td>
                        <td style={{ padding: '16px' }}>
                          <span className={`badge ${app.resumeScore >= 80 ? 'badge-cyan' : 'badge-blue'}`}>
                            {app.resumeScore}% Match
                          </span>
                        </td>
                        <td style={{ padding: '16px' }}>
                          <span className="badge badge-purple" style={{ textTransform: 'capitalize' }}>{app.status}</span>
                        </td>
                        <td style={{ padding: '16px', textAlign: 'right' }}>
                          {app.status !== 'Offered' ? (
                            <button 
                              onClick={() => advanceStatus(app.id, app.status)}
                              className="btn btn-secondary" 
                              style={{ padding: '6px 12px', fontSize: '0.75rem', borderColor: 'var(--accent-cyan)' }}
                            >
                              Advance Status
                            </button>
                          ) : (
                            <span style={{ fontSize: '0.75rem', color: 'var(--success)', fontWeight: '600' }}>✓ Offered Extended</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          /* Create job form */
          <div className="glass-panel" style={{ padding: '32px', borderRadius: '20px', maxWidth: '720px', margin: '0 auto' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '24px' }}>Post an Open Specification</h3>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '6px' }}>Role Title</label>
                  <input 
                    type="text" 
                    className="input-field" 
                    placeholder="e.g. Lead Devops Engineer"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '6px' }}>Company</label>
                  <input 
                    type="text" 
                    className="input-field" 
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '6px' }}>Salary Package</label>
                  <input 
                    type="text" 
                    className="input-field" 
                    placeholder="e.g. $120,000 - $150,000"
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '6px' }}>Location</label>
                  <input 
                    type="text" 
                    className="input-field" 
                    placeholder="e.g. Remote / Austin, TX"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '6px' }}>Workspace Style</label>
                  <select value={type} onChange={(e) => setType(e.target.value)} className="input-field">
                    <option value="Remote">Remote</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="On-site">On-site</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '6px' }}>Functional Area</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value)} className="input-field">
                    <option value="Software Engineering">Software Engineering</option>
                    <option value="AI & Data Science">AI & Data Science</option>
                    <option value="Design">Product Design</option>
                    <option value="Marketing">Marketing</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '6px' }}>Target Skills (Comma Separated)</label>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="e.g. React, Docker, Python"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: '600', display: 'block', marginBottom: '6px' }}>Job Description</label>
                <textarea 
                  className="input-field" 
                  style={{ height: '120px', resize: 'vertical' }}
                  placeholder="Enter detailed role specification..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button type="button" onClick={() => setShowPostForm(false)} className="btn btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-primary">Publish Listing</button>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
