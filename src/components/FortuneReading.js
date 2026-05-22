'use strict';

import React, { useState } from 'react';

export default function FortuneReading({ reading, name }) {
  const [activeTab, setActiveTab] = useState('general');

  if (!reading) return null;

  const tabs = [
    { id: 'general', label: 'Genel Yorum' },
    { id: 'love', label: 'Aşk & İlişkiler' },
    { id: 'career', label: 'İş & Kariyer' },
    { id: 'health', label: 'Sağlık & Yaşam' },
    { id: 'symbols', label: 'Çıkan Semboller' },
    { id: 'advice', label: 'Günün Tavsiyesi' }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'general':
        return <div className="reading-content"><p>{reading.general}</p></div>;
      case 'love':
        return <div className="reading-content"><p>{reading.love}</p></div>;
      case 'career':
        return <div className="reading-content"><p>{reading.career}</p></div>;
      case 'health':
        return <div className="reading-content"><p>{reading.health}</p></div>;
      case 'symbols':
        return (
          <div className="symbols-list fade-in-section">
            {reading.symbols && reading.symbols.length > 0 ? (
              reading.symbols.map((sym, idx) => (
                <div className="symbol-item" key={idx}>
                  <span className="symbol-name">✦ {sym.name}</span>
                  <span className="symbol-desc">{sym.desc}</span>
                </div>
              ))
            ) : (
              <p className="reading-content">Bu falda belirgin bir sembol saptanamadı, fakat telvelerin gizemi her yerde...</p>
            )}
          </div>
        );
      case 'advice':
        return (
          <div className="reading-content" style={{ fontStyle: 'italic', borderLeft: '3px solid var(--color-gold)', paddingLeft: '1rem' }}>
            <p>"{reading.advice}"</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="glass-panel fade-in-section">
      <h2 className="form-title" style={{ color: 'var(--color-gold)', marginBottom: '1.5rem' }}>
        ✦ Sevgili {name || 'Misafirimiz'}, Falınız Açıldı! ✦
      </h2>

      <div className="tab-container">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div style={{ minHeight: '180px', marginBottom: '1rem' }}>
        {renderContent()}
      </div>
    </div>
  );
}
