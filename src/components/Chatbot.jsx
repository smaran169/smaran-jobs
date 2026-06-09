import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hello! I am your AI Career Assistant. How can I help you design your future pathway today?",
      time: '11:42 AM'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);

  const quickPrompts = [
    "Critique my resume",
    "Predict a Software Salary",
    "Recommend skills for Lead AI Engineer",
    "How does CareerVerse work?"
  ];

  const handleSend = (text) => {
    if (!text.trim()) return;
    
    const userMsg = {
      sender: 'user',
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    // Generate responsive bot reply based on keywords
    setTimeout(() => {
      let replyText = "I'm processing that request. Try checking the AI Labs page or switching to the Candidate Dashboard to unlock detailed metrics!";
      
      const query = text.toLowerCase();
      if (query.includes('resume')) {
        replyText = "💡 Resumes score highest when they have metrics (e.g. 'boosted speeds by 30%'), clear headings, and skills matching the listing. Use our AI Resume Analyzer in the AI Labs tab for a comprehensive report!";
      } else if (query.includes('salary')) {
        replyText = "💰 AI Engineers average $150k - $190k. Frontend Engineers start around $80k. Try our interactive Salary Prediction Tool in the AI Labs tab!";
      } else if (query.includes('ai') || query.includes('skill')) {
        replyText = "🚀 To become a Lead AI Engineer, focus on PyTorch, Large Language Model optimization, vector databases, and PySpark. Take the AI Assessment test in AI Labs to claim your Verified Badge.";
      } else if (query.includes('how') || query.includes('work')) {
        replyText = "✨ CareerVerse matches candidate skill metrics with employer requisites. Candidates apply with one click and track interviews, while employers post jobs and view recommended talents on their recruit hub.";
      }
      
      const botMsg = {
        sender: 'bot',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
    }, 1000);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  return (
    <div style={{ position: 'fixed', bottom: '30px', right: '30px', zIndex: 1000 }}>
      {/* Closed Floating Badge */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="btn"
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'var(--primary-glow)',
            boxShadow: 'var(--neon-glow), var(--glass-shadow)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: 'none',
            color: '#fff',
            cursor: 'pointer'
          }}
        >
          <MessageSquare size={24} />
        </button>
      )}

      {/* Open Chat Dialog */}
      {isOpen && (
        <div className="glass-panel" style={{
          width: '360px',
          height: '480px',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          borderRadius: '20px',
          boxShadow: 'var(--glass-shadow), var(--neon-glow)',
          border: '1px solid rgba(139, 92, 246, 0.25)'
        }}>
          {/* Header */}
          <div style={{
            padding: '16px',
            background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(59, 130, 246, 0.2) 100%)',
            borderBottom: '1px solid var(--border-color)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'var(--primary-glow)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Bot size={18} color="#fff" />
              </div>
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: '600' }}>Verse Bot</h4>
                <span style={{ fontSize: '0.7rem', color: 'var(--accent-cyan)' }}>AI Career Mentor • Online</span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            background: 'rgba(10, 5, 29, 0.2)'
          }}>
            {messages.map((msg, index) => {
              const isBot = msg.sender === 'bot';
              return (
                <div key={index} style={{
                  display: 'flex',
                  justifyContent: isBot ? 'flex-start' : 'flex-end',
                  alignItems: 'flex-start',
                  gap: '8px'
                }}>
                  {isBot && (
                    <div style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      background: 'rgba(255, 255, 255, 0.05)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '1px solid var(--border-color)',
                      flexShrink: 0
                    }}>
                      <Bot size={12} color="var(--accent-purple)" />
                    </div>
                  )}
                  <div style={{
                    maxWidth: '80%',
                    padding: '10px 14px',
                    borderRadius: isBot ? '4px 16px 16px 16px' : '16px 4px 16px 16px',
                    background: isBot ? 'var(--bg-card)' : 'var(--btn-primary)',
                    color: isBot ? 'var(--text-primary)' : '#fff',
                    fontSize: '0.82rem',
                    lineHeight: '1.4',
                    border: isBot ? '1px solid var(--border-color)' : 'none',
                    boxShadow: isBot ? 'none' : '0 2px 8px rgba(139, 92, 246, 0.2)'
                  }}>
                    <div>{msg.text}</div>
                    <span style={{
                      display: 'block',
                      textAlign: 'right',
                      fontSize: '0.65rem',
                      opacity: 0.6,
                      marginTop: '4px'
                    }}>{msg.time}</span>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div style={{
            padding: '10px 16px',
            borderTop: '1px solid var(--border-color)',
            display: 'flex',
            gap: '6px',
            overflowX: 'auto',
            whiteSpace: 'nowrap',
            scrollbarWidth: 'none'
          }}>
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(p)}
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-secondary)',
                  padding: '4px 10px',
                  borderRadius: '12px',
                  fontSize: '0.75rem',
                  cursor: 'pointer'
                }}
              >
                {p}
              </button>
            ))}
          </div>

          {/* Footer Input */}
          <div style={{
            padding: '12px 16px',
            borderTop: '1px solid var(--border-color)',
            display: 'flex',
            gap: '10px',
            alignItems: 'center'
          }}>
            <input
              type="text"
              placeholder="Ask anything..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend(inputText)}
              className="input-field"
              style={{ padding: '8px 12px', fontSize: '0.85rem' }}
            />
            <button 
              onClick={() => handleSend(inputText)}
              className="btn btn-primary"
              style={{ padding: '8px 12px', borderRadius: '10px' }}
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
