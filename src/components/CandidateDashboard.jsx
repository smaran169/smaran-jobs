import React from 'react';
import { User, FileText, CheckCircle, ArrowRight, Award, Compass } from 'lucide-react';
import { initialJobs } from '../mockData';

export default function CandidateDashboard({ applications, savedJobs, onSelectJob }) {
  
  // Hardcoded Candidate Info
  const candidate = {
    name: "Smaran Kumar",
    title: "Full Stack Engineer",
    skills: ["React", "Node.js", "MongoDB", "JavaScript", "HTML5", "CSS3"],
    targetRole: "Lead Full Stack Architect",
    resumeScore: 88
  };

  const getStatusStep = (status) => {
    switch (status) {
      case 'Applied': return 1;
      case 'Review':
      case 'Shortlisted': return 2;
      case 'Interview': return 3;
      case 'Offered': return 4;
      default: return 1;
    }
  };

  const stepsList = [
    { label: "Applied", step: 1 },
    { label: "Review", step: 2 },
    { label: "Interview", step: 3 },
    { label: "Offered", step: 4 }
  ];

  // Recommendations: matches candidate skills
  const recommendedJobs = initialJobs.filter(job => 
    job.skills.some(s => candidate.skills.includes(s))
  ).slice(0, 3);

  // Skill Gap Analysis
  const gaps = [
    { skill: "AWS & Cloud Deployments", importance: "High", resource: "Architecting on AWS (Learning Platform)" },
    { skill: "Kubernetes & Orchestration", importance: "Medium", resource: "Certified Kubernetes Administrator (CKA)" },
    { skill: "System Architecture Design", importance: "High", resource: "System Design Primer Guide" }
  ];

  return (
    <div style={{ padding: '40px 0' }}>
      <div className="container">
        
        {/* Welcome Profile Bar */}
        <div className="glass-panel" style={{
          padding: '32px',
          borderRadius: '20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '24px',
          marginBottom: '32px'
        }}>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'var(--primary-glow)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.8rem',
              fontWeight: '700',
              color: '#fff'
            }}>
              SK
            </div>
            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Welcome Back, {candidate.name}</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{candidate.title} • Active job hunter</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {candidate.skills.slice(0, 4).map(skill => (
              <span key={skill} className="badge badge-purple">{skill}</span>
            ))}
          </div>
        </div>

        {/* Dashboard Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', marginBottom: '32px' }}>
          
          {/* Resume Analytics Card */}
          <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px', display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div style={{
              width: '90px',
              height: '90px',
              borderRadius: '50%',
              border: '8px solid var(--accent-cyan)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.4rem',
              fontWeight: '800'
            }}>
              {candidate.resumeScore}%
            </div>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: '600', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <FileText size={16} color="var(--accent-cyan)" />
                AI Resume Index
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                Your resume ranks high for Full Stack roles. Upload updates to analyze alignment.
              </p>
            </div>
          </div>

          {/* Skill Assessments Badges Card */}
          <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px', display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div style={{
              width: '90px',
              height: '90px',
              borderRadius: '50%',
              background: 'rgba(139, 92, 246, 0.1)',
              border: '2px dashed var(--accent-purple)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Award size={36} color="var(--accent-purple)" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: '600', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                Verified Badges
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                You have <strong>1 verified skill</strong>. Pass assessment challenges to earn more.
              </p>
            </div>
          </div>

        </div>

        {/* Timeline Tracking Section */}
        <div className="glass-panel" style={{ padding: '32px', borderRadius: '16px', marginBottom: '32px' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '24px' }}>Application Tracking Timeline</h3>
          
          {applications.length === 0 ? (
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textAlign: 'center', padding: '20px 0' }}>
              You haven't applied to any roles yet. Visit the Explore Jobs tab to start.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
              {applications.map((app) => {
                const currentStep = getStatusStep(app.status);
                return (
                  <div key={app.id} style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
                      <div>
                        <h4 style={{ fontSize: '1.05rem', fontWeight: '600' }}>{app.appliedRole}</h4>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Applied on {app.appliedDate}</span>
                      </div>
                      <span className={`badge ${app.status === 'Offered' ? 'badge-cyan' : 'badge-purple'}`}>
                        {app.status}
                      </span>
                    </div>

                    {/* Progress Bar Timeline */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', maxWidth: '600px', margin: '0 auto' }}>
                      <div style={{
                        position: 'absolute',
                        top: '12px',
                        left: '10px',
                        right: '10px',
                        height: '4px',
                        background: 'rgba(255,255,255,0.08)',
                        zIndex: 1
                      }} />
                      <div style={{
                        position: 'absolute',
                        top: '12px',
                        left: '10px',
                        width: `${((currentStep - 1) / 3) * 100}%`,
                        height: '4px',
                        background: 'var(--primary-glow)',
                        zIndex: 2,
                        transition: 'width 0.4s ease'
                      }} />

                      {stepsList.map((s) => {
                        const done = currentStep >= s.step;
                        return (
                          <div key={s.step} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 3, position: 'relative' }}>
                            <div style={{
                              width: '28px',
                              height: '28px',
                              borderRadius: '50%',
                              background: done ? 'var(--accent-purple)' : 'var(--bg-secondary)',
                              border: '2px solid ' + (done ? 'var(--accent-cyan)' : 'var(--border-color)'),
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontWeight: '600',
                              fontSize: '0.75rem',
                              color: done ? '#fff' : 'var(--text-secondary)'
                            }}>
                              {done ? '✓' : s.step}
                            </div>
                            <span style={{ fontSize: '0.75rem', marginTop: '6px', color: done ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                              {s.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recommendations & Skill Gap Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '32px' }}>
          
          {/* Suggested Jobs */}
          <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '600', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Compass size={18} color="var(--accent-cyan)" />
              Matched Opportunities
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {recommendedJobs.map((job) => (
                <div 
                  key={job.id} 
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '10px', border: '1px solid var(--border-color)' }}
                >
                  <div>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: '600' }}>{job.title}</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{job.company} • {job.salary}</p>
                  </div>
                  <button 
                    onClick={() => onSelectJob(job.id)}
                    style={{ background: 'none', border: 'none', color: 'var(--accent-purple)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Skill Gap Matrix */}
          <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '600', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              Skill Gap Matrix
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {gaps.map((gap, idx) => (
                <div key={idx} style={{ padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '10px', border: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h4 style={{ fontSize: '0.85rem', fontWeight: '600' }}>{gap.skill}</h4>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Ref: {gap.resource}</span>
                  </div>
                  <span className={`badge ${gap.importance === 'High' ? 'badge-purple' : 'badge-blue'}`} style={{ fontSize: '0.7rem' }}>
                    {gap.importance} Priority
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
