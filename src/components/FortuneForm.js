'use strict';

import React, { useState, useRef } from 'react';

export default function FortuneForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    name: '',
    gender: 'Kadın',
    relationship: 'Bekar',
    work: 'Çalışıyor',
    wish: ''
  });
  const [images, setImages] = useState([]);
  const fileInputRef = useRef(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const triggerFileInput = () => {
    if (images.length >= 5) {
      alert('En fazla 5 adet fincan fotoğrafı yükleyebilirsiniz.');
      return;
    }
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const remainingSlots = 5 - images.length;
    const filesToProcess = files.slice(0, remainingSlots);

    if (files.length > remainingSlots) {
      alert(`Maksimum 5 fotoğraf sınırına ulaşıldı. Sadece ilk ${remainingSlots} dosya eklendi.`);
    }

    filesToProcess.forEach(file => {
      if (!file.type.startsWith('image/')) {
        alert('Lütfen geçerli bir resim dosyası seçin.');
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages(prev => [...prev, {
          file,
          previewUrl: reader.result
        }]);
      };
      reader.readAsDataURL(file);
    });

    // Reset input value so same file can be selected again
    e.target.value = '';
  };

  const removeImage = (index, e) => {
    e.stopPropagation();
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (images.length === 0) {
      alert('Lütfen en az bir adet kahve fincanı veya tabağı fotoğrafı yükleyin.');
      return;
    }
    
    // Pass name, metadata, and base64 strings or files to onSubmit
    onSubmit({
      ...formData,
      images: images.map(img => img.previewUrl) // Send base64 strings directly for API route simplicity
    });
  };

  return (
    <div className="glass-panel fade-in-section">
      <h2 className="form-title">✦ Fal Bilgilerinizi Girin ✦</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label" htmlFor="name">Adınız</label>
            <input
              type="text"
              id="name"
              name="name"
              className="form-input"
              placeholder="Örn: İrem"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="gender">Cinsiyetiniz</label>
            <select
              id="gender"
              name="gender"
              className="form-select"
              value={formData.gender}
              onChange={handleInputChange}
            >
              <option value="Kadın">Kadın</option>
              <option value="Erkek">Erkek</option>
              <option value="Belirtmek İstemiyorum">Belirtmek İstemiyorum</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="relationship">İlişki Durumu</label>
            <select
              id="relationship"
              name="relationship"
              className="form-select"
              value={formData.relationship}
              onChange={handleInputChange}
            >
              <option value="Bekar">Bekar</option>
              <option value="İlişkisi Var">İlişkisi Var</option>
              <option value="Evli">Evli</option>
              <option value="Platonik">Platonik</option>
              <option value="Karışık">Kafası Karışık</option>
              <option value="Boşanmış / Ayrı">Ayrı / Boşanmış</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="work">Çalışma Durumu</label>
            <select
              id="work"
              name="work"
              className="form-select"
              value={formData.work}
              onChange={handleInputChange}
            >
              <option value="Çalışıyor">Çalışıyor</option>
              <option value="Öğrenci">Öğrenci</option>
              <option value="İş Arıyor">İş Arıyor</option>
              <option value="Ev Hanımı / Beyi">Ev Hanımı / Beyi</option>
              <option value="Emekli">Emekli</option>
            </select>
          </div>

          <div className="form-group full-width">
            <label className="form-label" htmlFor="wish">İçinizdeki Niyet veya Dilek (İsteğe Bağlı)</label>
            <textarea
              id="wish"
              name="wish"
              rows="3"
              className="form-textarea"
              placeholder="Aklınızdaki soruyu veya niyetlendiğiniz dileği yazabilirsiniz..."
              value={formData.wish}
              onChange={handleInputChange}
            ></textarea>
          </div>
        </div>

        <div className="form-group full-width">
          <label className="form-label">Kahve Fincanı & Tabak Fotoğrafları</label>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            multiple
            accept="image/*"
            style={{ display: 'none' }}
          />
          
          <div className="upload-zone" onClick={triggerFileInput}>
            <div className="upload-icon">☕</div>
            <div className="upload-text">Fincan veya Tabak Fotoğrafları Ekleyin</div>
            <div className="upload-subtext">Sürükleyip bırakabilir veya tıklayarak seçebilirsiniz. (En fazla 5 fotoğraf)</div>
          </div>
        </div>

        {images.length > 0 && (
          <div className="preview-grid fade-in-section">
            {images.map((img, idx) => (
              <div className="preview-card" key={idx}>
                <img src={img.previewUrl} alt={`Fincan ${idx + 1}`} className="preview-img" />
                <button
                  type="button"
                  className="remove-btn"
                  onClick={(e) => removeImage(idx, e)}
                  title="Resmi kaldır"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

        <button
          type="submit"
          className="btn-mystic"
          disabled={loading || images.length === 0}
        >
          <span>✨ Falımı Yorumla ✨</span>
        </button>
      </form>
    </div>
  );
}
