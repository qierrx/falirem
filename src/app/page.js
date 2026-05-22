'use client';

import React, { useState, useEffect } from 'react';
import CelestialBackground from '../components/CelestialBackground';
import Header from '../components/Header';
import FortuneForm from '../components/FortuneForm';
import FortuneReading from '../components/FortuneReading';
import FollowUpChat from '../components/FollowUpChat';

const LOADING_MESSAGES = [
  "Telveler süzülüyor, falınızın enerjisi hazırlanıyor...",
  "Geleceğin kapıları aralanıyor, aura akışınız okunuyor...",
  "Gizemli semboller çözümleniyor, kuşlar ve yollar beliriyor...",
  "Ahmet Abi gözlerini kapattı, telvelerin fısıltısını dinliyor...",
  "Üç vakte kadar olan sırlar dökülüyor, yıldız haritanız inceleniyor...",
  "Son detaylar bir araya getiriliyor, geleceğin resmi çiziliyor..."
];

export default function Home() {
  const [step, setStep] = useState('form'); // 'form' | 'loading' | 'result'
  const [userInfo, setUserInfo] = useState(null);
  const [reading, setReading] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [chatLoading, setChatLoading] = useState(false);
  const [error, setError] = useState(null);
  const [loadingMessageIdx, setLoadingMessageIdx] = useState(0);

  // Rotate loading messages during the analysis phase
  useEffect(() => {
    let interval;
    if (step === 'loading') {
      interval = setInterval(() => {
        setLoadingMessageIdx(prev => (prev + 1) % LOADING_MESSAGES.length);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [step]);

  const handleFormSubmit = async (formData) => {
    setLoading(true);
    setStep('loading');
    setError(null);
    setUserInfo(formData);

    try {
      const response = await fetch('/api/fortune', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Fal bakılırken bir sorun oluştu.');
      }

      setReading(data.reading);
      
      // Set initial greeting for the chat
      setChatMessages([
        {
          role: 'model',
          content: `Falın hazır kardeşim. Genel yorumu, aşk, iş ve sağlık analizlerini yukarıdaki sekmelerden okuyabilirsin. Aklına takılan ne varsa aşağıdan sor; telvelerin ne dediğini birlikte çözeriz. ✨`
        }
      ]);
      setStep('result');
    } catch (err) {
      console.error(err);
      setError(err.message || 'Bir teknik aksaklık yaşandı. Lütfen tekrar deneyin.');
      setStep('form');
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async (text) => {
    if (!text.trim() || chatLoading) return;

    const newMessages = [...chatMessages, { role: 'user', content: text }];
    setChatMessages(newMessages);
    setChatLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages,
          name: userInfo?.name,
          gender: userInfo?.gender,
          relationship: userInfo?.relationship,
          work: userInfo?.work,
          wish: userInfo?.wish
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Mesaj iletilemedi.');
      }

      setChatMessages(prev => [...prev, { role: 'model', content: data.reply }]);
    } catch (err) {
      console.error(err);
      setChatMessages(prev => [...prev, { 
        role: 'model', 
        content: "Kardeşim, enerjide ufak bir kesinti oldu sanırım. Sorunu tam alamadım; bir daha sorar mısın? 🔮" 
      }]);
    } finally {
      setChatLoading(false);
    }
  };

  const startNewFortune = () => {
    setStep('form');
    setReading(null);
    setUserInfo(null);
    setChatMessages([]);
    setError(null);
  };

  return (
    <div className="app-container">
      <CelestialBackground />
      
      <main className="main-content">
        <Header />

        {error && (
          <div className="glass-panel fade-in-section" style={{ borderColor: '#ef4444', backgroundColor: 'rgba(239, 68, 68, 0.05)' }}>
            <p style={{ color: '#ef4444', textAlign: 'center', fontWeight: '600' }}>⚠️ Hata: {error}</p>
          </div>
        )}

        {step === 'form' && (
          <FortuneForm onSubmit={handleFormSubmit} loading={loading} />
        )}

        {step === 'loading' && (
          <div className="glass-panel fade-in-section loader-container">
            <div className="coffee-brewer">
              <div className="cup-glow"></div>
              <div className="swirling-symbols"></div>
              <span className="brewing-cup">☕</span>
            </div>
            <h3 className="mystic-loading-text">Ahmet Abi Telvelere Bakıyor</h3>
            <p className="mystic-loading-subtext">{LOADING_MESSAGES[loadingMessageIdx]}</p>
          </div>
        )}

        {step === 'result' && (
          <div className="fade-in-section">
            <FortuneReading reading={reading} name={userInfo?.name} />
            
            <FollowUpChat 
              messages={chatMessages} 
              onSendMessage={handleSendMessage} 
              loading={chatLoading} 
            />

            <button 
              onClick={startNewFortune}
              className="btn-mystic" 
              style={{ marginTop: '1.5rem', background: 'rgba(18, 11, 36, 0.7)', border: '1px solid var(--color-gold)', color: 'var(--color-gold)' }}
            >
              ✨ Yeni Bir Fal Kapat ✨
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
