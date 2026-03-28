import React, { useState, useEffect, useRef, useCallback } from 'react';
import axios from 'axios';
import './Chat.css';

const API = 'http://localhost:5000/api/ai/chat';

const SUGGESTIONS = [
  'What is useState hook?',
  'Explain useEffect with example',
  'What is REST API?',
  'Difference between let and const',
  'How does MongoDB work?',
];

export default function Chat() {
  const [messages, setMessages]   = useState([
    { role: 'assistant', content: "Hi! I'm your AI study assistant 🎓 Ask me anything about React, Node.js, MongoDB or your coursework!" }
  ]);
  const [input, setInput]         = useState('');
  const [loading, setLoading]     = useState(false);
  const bottomRef                 = useRef(null);

  // Auto-scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = useCallback(async (text) => {
    const msg = (text || input).trim();
    if (!msg || loading) return;

    const userMsg = { role: 'user', content: msg };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    // Build history for multi-turn context (last 8 messages)
    const history = messages.slice(-8);

    try {
      const { data } = await axios.post(API, { message: msg, history });
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
    } catch {
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: '⚠ Could not connect to AI. Make sure the backend is running.' }
      ]);
    } finally {
      setLoading(false);
    }
  }, [input, loading, messages]);

  const clearChat = () => {
    setMessages([{ role: 'assistant', content: "Chat cleared! Ask me anything 🎓" }]);
  };

  // Conditional rendering: show suggestion chips only on welcome screen
  const showSuggestions = messages.length === 1;

  return (
    <div className="container">
      <div className="chat-header">
        <h1 className="page-title">🤖 AI Study Assistant</h1>
        <button className="btn btn-ghost btn-sm" onClick={clearChat}>
          🗑 Clear
        </button>
      </div>

      {/* Chat window */}
      <div className="chat-window">
        {messages.map((m, i) => (
          <div key={i} className={`chat-row ${m.role}`}>
            <div className={`chat-avatar ${m.role}`}>
              {m.role === 'user' ? '👤' : '🤖'}
            </div>
            <div className={`chat-bubble ${m.role}`}>
              {m.content}
            </div>
          </div>
        ))}

        {/* Conditional rendering: quick suggestions */}
        {showSuggestions && (
          <div className="suggestions">
            <p className="suggestions-label">Try asking:</p>
            <div className="suggestions-row">
              {SUGGESTIONS.map(s => (
                <button
                  key={s}
                  className="suggestion-chip"
                  onClick={() => sendMessage(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Conditional rendering: loading indicator */}
        {loading && (
          <div className="chat-row assistant">
            <div className="chat-avatar assistant">🤖</div>
            <div className="chat-bubble assistant typing">
              <span className="dot" /><span className="dot" /><span className="dot" />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input row */}
      <div className="chat-input-row">
        <input
          className="form-input chat-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
          placeholder="Ask anything about your studies…"
          disabled={loading}
        />
        <button
          className="btn btn-primary"
          onClick={() => sendMessage()}
          disabled={!input.trim() || loading}
        >
          Send ➤
        </button>
      </div>
      <p className="chat-footer">
        Powered by AI · Press Enter to send
      </p>
    </div>
  );
}
