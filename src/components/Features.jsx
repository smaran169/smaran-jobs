import React, { useState } from 'react';
import { Sparkles, Brain, Cpu, TrendingUp, Compass, Award, Search, CheckCircle, AlertTriangle, Play } from 'lucide-react';
import { initialJobs, skillAssessments, careerRoadmaps } from '../mockData';

export default function Features({ onApplySuccess, addNotification }) {
  const [activeSubTab, setActiveSubTab] = useState('matching');

  // AI Job Matcher State
  const [userSkillsInput, setUserSkillsInput] = useState('React, JavaScript, Node.js');
  const [matchedResults, setMatchedResults] = useState([]);

  // Resume Analyzer State
  const [resumeText, setResumeText] = useState('');
  const [analyzerRole, setAnalyzerRole] = useState('Software Engineering');
  const [analysisResult, setAnalysisResult] = useState(null);

  // Salary Predictor State
  const [predRole, setPredRole] = useState('Software Engineering');
  const [predExp, setPredExp] = useState(3);
  const [predSkills, setPredSkills] = useState(['React', 'Node.js']);
  const [predictedValue, setPredictedValue] = useState(null);

  // Career Roadmap State
  const [roadmapRole, setRoadmapRole] = useState('Frontend Engineer');

  // Assessment State
  const [selectedCategory, setSelectedCategory] = useState('Software Engineering');
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizResult, setQuizResult] = useState(null);
  const [quizStarted, setQuizStarted] = useState(false);

  // Handle AI Matching
  const handleMatching = () => {
    const entered = userSkillsInput.split(',').map(s => s.trim().toLowerCase()).filter(s => s.length > 0);
    if (entered.length === 0) return;

    const matches = initialJobs.map(job => {
      const matchCount = job.skills.filter(s => entered.includes(s.toLowerCase())).length;
      const score = Math.round((matchCount / job.skills.length) * 100);
      return { ...job, matchScore: score };
    }).sort((a, b) => b.matchScore - a.matchScore);

    setMatchedResults(matches);
    addNotification(`AI Matcher executed for skills: ${userSkillsInput}. Best match: ${matches[0]?.matchScore}% with ${matches[0]?.company}`);
  };

  // Handle Resume Analysis
  const handleResumeAnalysis = () => {
    if (!resumeText.trim()) return;
    
    // Simulated rules
    const textLower = resumeText.toLowerCase();
    const scoreBase = textLower.length > 200 ? 65 : 40;
    const hasMetrics = /\b\d+%\b|\b\$\d+|\bboost|\bimprov/i.test(textLower);
    const scoreMetrics = hasMetrics ? 15 : 0;
    
    const targetKeywords = {
      'Software Engineering': ['react', 'node', 'javascript', 'database', 'git'],
      'AI & Data Science': ['python', 'pytorch', 'model', 'llm', 'mlops'],
      'Design': ['figma', 'ux', 'ui', 'css', 'prototype']
    }[analyzerRole] || [];

    const foundKeywords = targetKeywords.filter(kw => textLower.includes(kw));
    const missingKeywords = targetKeywords.filter(kw => !textLower.includes(kw));
    const scoreKeywords = foundKeywords.length * 5;

    const finalScore = Math.min(100, scoreBase + scoreMetrics + scoreKeywords);

    setAnalysisResult({
      score: finalScore,
      hasMetrics,
      foundKeywords,
      missingKeywords,
      feedback: finalScore > 80 
        ? "Excellent structured layout. Good usage of role keywords and performance metrics." 
        : "Consider adding measurable impact metrics and embedding key technological terms like: " + missingKeywords.join(', ')
    });

    addNotification(`Resume analyzed. Overall alignment score: ${finalScore}%`);
  };

  // Handle Salary Prediction
  const handleSalaryPrediction = () => {
    let base = 70000;
    if (predRole === 'AI & Data Science') base = 95000;
    if (predRole === 'Design') base = 65000;

    const multiplier = 1 + (predExp * 0.08);
    const skillBonus = predSkills.length * 4000;
    const finalVal = Math.round((base * multiplier) + skillBonus);
    
    setPredictedValue({
      low: Math.round(finalVal * 0.9),
      high: Math.round(finalVal * 1.1),
      avg: finalVal
    });
  };

  // Handle Quiz Submissions
  const handleQuizAnswer = (optionIdx) => {
    setQuizAnswers({ ...quizAnswers, [currentQuizIndex]: optionIdx });
  };

  const handleNextQuiz = () => {
    const totalQuestions = skillAssessments[selectedCategory]?.length || 0;
    if (currentQuizIndex < totalQuestions - 1) {
      setCurrentQuizIndex(currentQuizIndex + 1);
    } else {
      // Evaluate
      const questions = skillAssessments[selectedCategory];
      let correct = 0;
      questions.forEach((q, idx) => {
        if (quizAnswers[idx] === q.correctIndex) correct++;
      });
      const scorePercentage = Math.round((correct / questions.length) * 100);
      setQuizResult({
        correct,
        total: questions.length,
        score: scorePercentage
      });
      addNotification(`Skill assessment completed! Category: ${selectedCategory}, Score: ${scorePercentage}%`);
    }
  };

  const resetQuiz = () => {
    setQuizAnswers({});
    setCurrentQuizIndex(0);
    setQuizResult(null);
    setQuizStarted(false);
  };

  return (
    <section style={{ padding: '40px 0' }}>
      <div className="container">
        
        {/* Navigation Sidebar/Top Header for Lab Features */}
        <div className="glass-panel" style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          padding: '16px',
          borderRadius: '16px',
          marginBottom: '32px',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Cpu size={22} color="var(--accent-purple)" />
            AI Labs Portal
          </h2>
          
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {[
              { id: 'matching', label: 'AI Job Matcher', icon: Brain },
              { id: 'analyzer', label: 'Resume Analyzer', icon: Award },
              { id: 'roadmap', label: 'Career Roadmaps', icon: Compass },
              { id: 'salary', label: 'Salary Predictor', icon: TrendingUp },
              { id: 'quiz', label: 'Skill Assessments', icon: Play }
            ].map(tab => {
              const Icon = tab.icon;
              const active = activeSubTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveSubTab(tab.id);
                    resetQuiz();
                  }}
                  className="btn"
                  style={{
                    background: active ? 'var(--btn-primary)' : 'rgba(255,255,255,0.05)',
                    color: active ? '#fff' : 'var(--text-primary)',
                    padding: '8px 16px',
                    fontSize: '0.85rem',
                    borderRadius: '8px'
                  }}
                >
                  <Icon size={14} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Display Panels */}
        <div className="glass-panel" style={{ padding: '32px', borderRadius: '20px' }}>
          
          {/* AI MATCHING SUB TAB */}
          {activeSubTab === 'matching' && (
            <div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: '600', marginBottom: '8px' }}>AI-Powered Job Matcher</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
                Paste your technical skills separated by commas, and our NLP models will index and display aligning role openings.
              </p>
              
              <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
                <input 
                  type="text" 
                  className="input-field" 
                  value={userSkillsInput}
                  onChange={(e) => setUserSkillsInput(e.target.value)}
                  placeholder="e.g. React, Node.js, Python, Figma"
                />
                <button className="btn btn-primary" onClick={handleMatching}>Match Skills</button>
              </div>

              {matchedResults.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {matchedResults.map(job => (
                    <div key={job.id} className="glass-panel" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <span style={{ fontSize: '1.5rem' }}>{job.logo}</span>
                          <div>
                            <h4 style={{ fontSize: '1rem', fontWeight: '600' }}>{job.title}</h4>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{job.company}</p>
                          </div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                        <div style={{ textAlign: 'right' }}>
                          <span className="badge badge-purple" style={{ fontSize: '0.8rem' }}>
                            {job.matchScore}% Match
                          </span>
                        </div>
                        <button className="btn btn-secondary" onClick={() => onApplySuccess(job)}>Apply Now</button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
                  Enter skills above and run alignment search.
                </div>
              )}
            </div>
          )}

          {/* RESUME ANALYZER SUB TAB */}
          {activeSubTab === 'analyzer' && (
            <div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: '600', marginBottom: '8px' }}>AI Resume Analyzer</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
                Simulate parsing of your resume structure. Select the target role and paste your text below.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Target Role</label>
                    <select 
                      value={analyzerRole} 
                      onChange={(e) => setAnalyzerRole(e.target.value)} 
                      className="input-field"
                    >
                      <option value="Software Engineering">Software Developer</option>
                      <option value="AI & Data Science">AI Engineer</option>
                      <option value="Design">Product Designer</option>
                    </select>
                  </div>
                  <button className="btn btn-primary" onClick={handleResumeAnalysis}>Analyze Resume</button>
                </div>

                <div>
                  <textarea 
                    className="input-field" 
                    style={{ height: '140px', fontFamily: 'monospace', fontSize: '0.8rem', resize: 'vertical' }}
                    placeholder="Paste resume content here... (Include experiences, metrics like 20% increase, and stack skills)"
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                  />
                </div>
              </div>

              {analysisResult && (
                <div className="glass-panel" style={{ marginTop: '24px', padding: '24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
                  <div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: '600', marginBottom: '12px' }}>Structural Analytics</h4>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{
                        width: '72px',
                        height: '72px',
                        borderRadius: '50%',
                        border: '6px solid var(--accent-purple)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: '700',
                        fontSize: '1.2rem'
                      }}>
                        {analysisResult.score}%
                      </div>
                      <div>
                        <span style={{ fontWeight: '600', fontSize: '0.85rem' }}>Parse Score</span>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Based on keyword matching & layout markers.</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: '600', marginBottom: '12px' }}>AI Critical Feedback</h4>
                    <p style={{ fontSize: '0.8rem', lineHeight: '1.5', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                      {analysisResult.feedback}
                    </p>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '10px' }}>
                      {analysisResult.foundKeywords.map(kw => (
                        <span key={kw} className="badge badge-blue" style={{ fontSize: '0.7rem' }}>✓ {kw}</span>
                      ))}
                      {analysisResult.missingKeywords.map(kw => (
                        <span key={kw} className="badge badge-purple" style={{ fontSize: '0.7rem', opacity: 0.6 }}>⚠ Missing: {kw}</span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* CAREER ROADMAP SUB TAB */}
          {activeSubTab === 'roadmap' && (
            <div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: '600', marginBottom: '8px' }}>Interactive Career Roadmaps</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
                Select a futuristic path to generate an educational curriculum map.
              </p>

              <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
                {Object.keys(careerRoadmaps).map(role => (
                  <button
                    key={role}
                    onClick={() => setRoadmapRole(role)}
                    className="btn"
                    style={{
                      background: roadmapRole === role ? 'rgba(139, 92, 246, 0.12)' : 'transparent',
                      border: '1px solid ' + (roadmapRole === role ? 'var(--accent-purple)' : 'var(--border-color)'),
                      color: roadmapRole === role ? 'var(--accent-purple)' : 'var(--text-secondary)',
                      fontSize: '0.85rem'
                    }}
                  >
                    {role}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative' }}>
                {careerRoadmaps[roadmapRole]?.map((step, idx) => (
                  <div key={idx} className="glass-panel" style={{
                    padding: '20px',
                    display: 'flex',
                    gap: '20px',
                    alignItems: 'center',
                    borderLeft: '4px solid var(--accent-cyan)'
                  }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: 'var(--primary-glow)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: '700',
                      color: '#fff',
                      fontSize: '1rem',
                      flexShrink: 0
                    }}>
                      {step.step}
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '4px' }}>{step.title}</h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SALARY PREDICTOR SUB TAB */}
          {activeSubTab === 'salary' && (
            <div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: '600', marginBottom: '8px' }}>Salary Prediction Engine</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
                Uses current market demands, experience matrices, and technical stacks to outline an expected salary benchmark.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Functional Area</label>
                    <select value={predRole} onChange={(e) => setPredRole(e.target.value)} className="input-field">
                      <option value="Software Engineering">Software Engineering</option>
                      <option value="AI & Data Science">AI & Machine Learning</option>
                      <option value="Design">Visual/UX Design</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Years of Experience ({predExp} yrs)</label>
                    <input 
                      type="range" 
                      min="0" 
                      max="12" 
                      value={predExp} 
                      onChange={(e) => setPredExp(parseInt(e.target.value))} 
                      style={{ width: '100%', accentColor: 'var(--accent-purple)' }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Skill Multipliers</label>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {['React', 'Node.js', 'PyTorch', 'LLMs', 'Kubernetes', 'Figma'].map(skill => {
                        const included = predSkills.includes(skill);
                        return (
                          <button
                            key={skill}
                            onClick={() => {
                              if (included) {
                                setPredSkills(predSkills.filter(s => s !== skill));
                              } else {
                                setPredSkills([...predSkills, skill]);
                              }
                            }}
                            className="btn"
                            style={{
                              padding: '4px 10px',
                              fontSize: '0.75rem',
                              background: included ? 'var(--btn-primary)' : 'rgba(255,255,255,0.05)',
                              color: included ? '#fff' : 'var(--text-secondary)',
                              borderRadius: '8px'
                            }}
                          >
                            {skill}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button className="btn btn-primary" onClick={handleSalaryPrediction} style={{ marginTop: '10px' }}>Calculate Estimate</button>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {predictedValue ? (
                    <div className="glass-panel" style={{ padding: '32px', textAlign: 'center', width: '100%' }}>
                      <h4 style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '8px', textTransform: 'uppercase' }}>Predicted Midpoint</h4>
                      <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--accent-cyan)', marginBottom: '16px' }}>
                        ${predictedValue.avg.toLocaleString()}
                      </h2>
                      <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '16px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        <span>Low Range: ${predictedValue.low.toLocaleString()}</span>
                        <span>High Range: ${predictedValue.high.toLocaleString()}</span>
                      </div>
                    </div>
                  ) : (
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Adjust inputs and compute salary.</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* SKILL ASSESSMENT TESTS */}
          {activeSubTab === 'quiz' && (
            <div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: '600', marginBottom: '8px' }}>Verified Skill Assessments</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
                Complete domain assessments to earn verification badges for your candidate dashboard.
              </p>

              {!quizStarted ? (
                <div>
                  <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
                    {Object.keys(skillAssessments).map(cat => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className="btn"
                        style={{
                          background: selectedCategory === cat ? 'rgba(139, 92, 246, 0.12)' : 'transparent',
                          border: '1px solid ' + (selectedCategory === cat ? 'var(--accent-purple)' : 'var(--border-color)'),
                          color: selectedCategory === cat ? 'var(--accent-purple)' : 'var(--text-secondary)'
                        }}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                  <button className="btn btn-primary" onClick={() => setQuizStarted(true)}>Start Test</button>
                </div>
              ) : quizResult ? (
                <div style={{ textAlign: 'center', padding: '20px' }}>
                  <Award size={60} color="var(--accent-cyan)" style={{ marginBottom: '16px' }} />
                  <h4 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '8px' }}>Test Completed!</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                    You scored {quizResult.score}% ({quizResult.correct} of {quizResult.total} answers correct).
                  </p>
                  {quizResult.score >= 70 ? (
                    <div style={{ display: 'inline-block', padding: '8px 16px', background: 'rgba(16, 185, 129, 0.15)', color: 'var(--success)', borderRadius: '10px', fontWeight: '600', fontSize: '0.85rem', marginBottom: '20px' }}>
                      ✓ Verified Skill Badge Earned! Added to your dashboard.
                    </div>
                  ) : (
                    <p style={{ color: 'var(--danger)', fontSize: '0.8rem', marginBottom: '20px' }}>Score at least 70% to claim verification badge.</p>
                  )}
                  <div>
                    <button className="btn btn-secondary" onClick={resetQuiz}>Retry Test</button>
                  </div>
                </div>
              ) : (
                <div>
                  {/* Current Quiz Step */}
                  {(() => {
                    const qList = skillAssessments[selectedCategory] || [];
                    const q = qList[currentQuizIndex];
                    if (!q) return <p>No questions found.</p>;
                    return (
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                          <span>Category: {selectedCategory}</span>
                          <span>Question {currentQuizIndex + 1} of {qList.length}</span>
                        </div>
                        <h4 style={{ fontSize: '1.05rem', fontWeight: '600', marginBottom: '20px' }}>{q.question}</h4>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
                          {q.options.map((opt, idx) => {
                            const isSelected = quizAnswers[currentQuizIndex] === idx;
                            return (
                              <button
                                key={idx}
                                onClick={() => handleQuizAnswer(idx)}
                                style={{
                                  background: isSelected ? 'rgba(139, 92, 246, 0.15)' : 'rgba(255,255,255,0.02)',
                                  border: '1px solid ' + (isSelected ? 'var(--accent-purple)' : 'var(--border-color)'),
                                  color: 'var(--text-primary)',
                                  padding: '12px 16px',
                                  borderRadius: '10px',
                                  textAlign: 'left',
                                  cursor: 'pointer',
                                  fontSize: '0.85rem'
                                }}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <button className="btn btn-secondary" onClick={resetQuiz}>Cancel</button>
                          <button 
                            className="btn btn-primary" 
                            disabled={quizAnswers[currentQuizIndex] === undefined} 
                            onClick={handleNextQuiz}
                          >
                            {currentQuizIndex === qList.length - 1 ? 'Finish Assessment' : 'Next Question'}
                          </button>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}

            </div>
          )}

        </div>

      </div>
    </section>
  );
}
