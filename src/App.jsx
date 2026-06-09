import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import Hero from './components/Hero';
import Features from './components/Features';
import Jobs from './components/Jobs';
import CandidateDashboard from './components/CandidateDashboard';
import EmployerDashboard from './components/EmployerDashboard';
import { FAQPage, PricingPage, BlogPage } from './components/StaticPages';
import { initialJobs, initialApplicants } from './mockData';

export default function App() {
  const [currentTab, setCurrentTab] = useState('home');
  const [role, setRole] = useState('candidate'); // 'candidate' or 'employer'
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [jobs, setJobs] = useState(initialJobs);
  const [applicants, setApplicants] = useState(initialApplicants);
  const [savedJobs, setSavedJobs] = useState([]);
  
  // Real-time Notifications list
  const [notifications, setNotifications] = useState([
    "Welcome to SmaranJobs! Complete your Resume Analysis to start matching.",
    "Elena Rostova applied for UI/UX Product Designer."
  ]);

  // Sidebar & Search filters from Hero
  const [searchFilters, setSearchFilters] = useState({
    role: '',
    location: '',
    salary: '',
    experience: ''
  });

  // Track user applied jobs
  const [myApplications, setMyApplications] = useState([
    {
      id: "app-my-1",
      appliedRole: "Senior Full Stack Developer",
      appliedJobId: "job-2",
      appliedDate: "May 28, 2026",
      status: "Interview"
    }
  ]);

  // Sync theme attribute to HTML tag
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const toggleRole = () => {
    setRole(prev => prev === 'candidate' ? 'employer' : 'candidate');
    // Direct user to correct dashboard when role flips
    setCurrentTab('dashboard');
  };

  const addNotification = (msg) => {
    setNotifications(prev => [msg, ...prev]);
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  // Search Submit handler
  const handleSearchSubmit = (filters) => {
    setSearchFilters(filters);
    setCurrentTab('jobs');
  };

  const resetSearchFilters = () => {
    setSearchFilters({ role: '', location: '', salary: '', experience: '' });
  };

  // Click Trending job on Hero
  const handleSelectJobFromHero = (jobId) => {
    const job = jobs.find(j => j.id === jobId);
    if (job) {
      setSearchFilters({ role: job.title, location: '', salary: '', experience: '' });
      setCurrentTab('jobs');
    }
  };

  // Job Bookmark toggle
  const handleSaveJob = (jobId) => {
    setSavedJobs(prev => {
      const exists = prev.includes(jobId);
      if (exists) {
        addNotification(`Removed job from saved listings.`);
        return prev.filter(id => id !== jobId);
      } else {
        const job = jobs.find(j => j.id === jobId);
        addNotification(`Bookmarked: ${job ? job.title : 'Job Spec'}.`);
        return [...prev, jobId];
      }
    });
  };

  // Quick Apply handler
  const handleApplySuccess = (job) => {
    // Check if already applied
    const alreadyApplied = myApplications.some(app => app.appliedJobId === job.id);
    if (alreadyApplied) {
      addNotification(`You have already applied for the position of: ${job.title}.`);
      alert("You have already applied to this job spec!");
      return;
    }

    const newApp = {
      id: `app-my-${Date.now()}`,
      appliedRole: job.title,
      appliedJobId: job.id,
      appliedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      status: "Applied"
    };

    const newEmployerApplicant = {
      id: `app-emp-${Date.now()}`,
      candidateName: "Smaran Kumar",
      candidateEmail: "smaran.kumar@example.com",
      appliedRole: job.title,
      appliedJobId: job.id,
      resumeScore: 88,
      status: "Applied",
      appliedDate: newApp.appliedDate,
      skills: ["React", "Node.js", "MongoDB"],
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Smaran"
    };

    setMyApplications(prev => [newApp, ...prev]);
    setApplicants(prev => [newEmployerApplicant, ...prev]);
    addNotification(`Successfully applied to ${job.title} at ${job.company}!`);
    alert(`Application submitted to ${job.company} successfully! Track it on your dashboard.`);
  };

  // Employer Post Job handler
  const handlePostJob = (newJob) => {
    const jobWithId = {
      ...newJob,
      id: `job-${Date.now()}`
    };

    setJobs(prev => [jobWithId, ...prev]);
    addNotification(`New listing published: ${newJob.title} by ${newJob.company}.`);
    alert(`Your job spec for ${newJob.title} is now active!`);
  };

  // Employer Advance Applicant
  const handleUpdateApplicantStatus = (appId, nextStatus) => {
    setApplicants(prev => prev.map(app => {
      if (app.id === appId) {
        addNotification(`Candidate ${app.candidateName} status progressed to ${nextStatus}.`);
        return { ...app, status: nextStatus };
      }
      return app;
    }));

    // If it is 'Smaran Kumar' (simulating user dashboard updates)
    setMyApplications(prev => prev.map(app => {
      // Find matching job applied
      const empApp = applicants.find(a => a.id === appId);
      if (empApp && app.appliedJobId === empApp.appliedJobId) {
        return { ...app, status: nextStatus };
      }
      return app;
    }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative' }}>
      
      {/* Background Ambient Lights */}
      <div className="ambient-glow glow-purple"></div>
      <div className="ambient-glow glow-blue"></div>

      {/* Header */}
      <Header 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab}
        theme={theme}
        toggleTheme={toggleTheme}
        role={role}
        toggleRole={toggleRole}
        notifications={notifications}
        clearNotifications={clearNotifications}
      />

      {/* Main Pages router */}
      <main style={{ flex: 1 }}>
        {currentTab === 'home' && (
          <Hero 
            onSearchSubmit={handleSearchSubmit} 
            onSelectJob={handleSelectJobFromHero} 
          />
        )}
        
        {currentTab === 'jobs' && (
          <Jobs 
            jobs={jobs} 
            onApplySuccess={handleApplySuccess} 
            onSaveJob={handleSaveJob} 
            savedJobs={savedJobs}
            searchFilters={searchFilters}
            resetSearchFilters={resetSearchFilters}
          />
        )}

        {currentTab === 'features' && (
          <Features 
            onApplySuccess={handleApplySuccess} 
            addNotification={addNotification} 
          />
        )}

        {currentTab === 'dashboard' && (
          role === 'candidate' ? (
            <CandidateDashboard 
              applications={myApplications} 
              savedJobs={savedJobs} 
              onSelectJob={handleSelectJobFromHero}
            />
          ) : (
            <EmployerDashboard 
              jobs={jobs} 
              onPostJob={handlePostJob} 
              applicants={applicants}
              onUpdateApplicantStatus={handleUpdateApplicantStatus}
            />
          )
        )}

        {currentTab === 'blog' && <BlogPage />}
        {currentTab === 'pricing' && <PricingPage addNotification={addNotification} />}
        {currentTab === 'faq' && <FAQPage />}
      </main>

      {/* Chatbot Helper */}
      <Chatbot />

      {/* Footer */}
      <Footer setCurrentTab={setCurrentTab} />

    </div>
  );
}
