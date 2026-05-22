'use strict';

import React, { useState, useRef, useEffect } from 'react';

export default function FollowUpChat({ messages, onSendMessage, loading }) {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  const suggestions = [
    "Hanemde üç vakte kadar ne var?",
    "Yolculuk veya taşınma görünüyor mu?",
    "Kafamdaki kişiyle geleceğim nasıl?",
    "Üzerimde nazar veya göz var mı?",
    "Yakın zamanda para veya şans kapısı açılacak mı?"
  ];

  const handleSend = (text) => {
    if (!text.trim() || loading) return;
    onSendMessage(text);
    setInputValue('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSend(inputValue);
  };

  const handleSuggestionClick = (suggestion) => {
    handleSend(suggestion);
  };

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  return (
    <div className="glass-panel fade-in-section chat-container">
      <div className="chat-header">
        <div className="chat-avatar">🔮</div>
        <div className="chat-header-info">
          <h3>Ahmet Abi</h3>
          <p>Fincanının sırlarını sormaya devam et...</p>
        </div>
      </div>

      <div className="chat-messages">
        {messages.map((msg, idx) => (
          <div key={idx} className={`chat-bubble ${msg.role === 'user' ? 'user' : 'ai'}`}>
            {msg.content}
          </div>
        ))}
        
        {loading && (
          <div className="chat-bubble ai typing-indicator">
            <div className="typing-dot"></div>
            <div className="typing-dot"></div>
            <div className="typing-dot"></div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="suggestions-grid">
        {suggestions.map((suggestion, idx) => (
          <button
            key={idx}
            className="suggestion-chip"
            onClick={() => handleSuggestionClick(suggestion)}
            disabled={loading}
          >
            {suggestion}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="chat-input-area">
        <input
          type="text"
          className="chat-input"
          placeholder="Ahmet Abi'ye bir soru sor..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={loading}
        />
        <button
          type="submit"
          className="chat-send-btn"
          disabled={loading || !inputValue.trim()}
          title="Gönder"
        >
          ✦
        </button>
      </form>
    </div>
  );
}
