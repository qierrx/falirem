# 🔮 AuraFal - %100 Yapay Zeka Kahve Falı

AuraFal, kahve fincanınızın fotoğraflarını yükleyerek yapay zeka destekli kahve falcısı **Ahmet Abi**'den ses getiren, derinlemesine analizler almanızı ve falınızla ilgili her konuda soru sormanızı sağlayan premium bir web uygulamasıdır.

Uygulama, Vercel üzerinde hızlı ve güvenli serverless entegrasyonu sağlamak amacıyla **Next.js (App Router)** ve Google'ın en yeni **Gemini 2.5 Flash** (via `@google/genai` SDK) modeli ile güçlendirilmiştir. Arayüzü, göze hitap eden derin mistik renkler, animasyonlu yıldızlı gökyüzü arkaplanı ve gelişmiş "glassmorphism" paneller ile tamamen **Vanilla CSS** kullanılarak tasarlanmıştır.

## ✨ Özellikler
* 📸 **Gelişmiş Fotoğraf Yükleme**: Fincanın içi, tabağı, genel görünüm vb. detaylar için sınırları zorlayarak **en fazla 5 adet** fotoğraf yükleme desteği.
* 🧠 **Zeki & Mistik Yorumcu (Ahmet Abi)**: Falcılık literatürüne (kuş, yol, balık vb. telve sembolleri) hakim, erkek falcı üslubunda ve kişiselleştirilmiş bir Turkish kahve falı personası.
* 💬 **Soru-Cevap & Sohbet (Chat)**: Fal yorumlandıktan sonra kullanıcının fincanın sırları etrafında istediği soruyu sorup anında mistik cevaplar alabileceği, geçmişi hatırlayan kesintisiz sohbet arayüzü.
* 📱 **%100 Mobil Uyumlu**: Masaüstü ekranlarından en dar mobil ekranlara kadar akıcı kayma, buton titremesi, geçiş animasyonları ve şık kart tasarımları ile kusursuz UX.
* ⚡ **Ultra Optimize**: Herhangi bir CSS kütüphanesi (Tailwind vb.) kullanılmadan, en saf ve hızlı Vanilla CSS ile sayfa performansı maksimize edilmiştir.

---

## 🛠️ Yerel Çalıştırma & Kurulum

Uygulamayı yerel bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyin:

### 1. Bağımlılıkları Yükleyin
Proje klasöründe terminali açarak npm paketlerini kurun:
```bash
npm install
```

### 2. API Anahtarını Tanımlayın
Projenin ana dizininde ( `package.json` ile aynı klasörde ) **`.env.local`** adında bir dosya oluşturun. Dosya adı nokta ile başlamalıdır (`env.local` değil):

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Örnek için `.env.example` dosyasını kopyalayabilirsiniz. Anahtar yoksa [Google AI Studio](https://aistudio.google.com/) üzerinden ücretsiz alınır.

**Önemli:** `.env.local` ekledikten veya değiştirdikten sonra `npm run dev` sürecini durdurup yeniden başlatın; Next.js ortam değişkenlerini yalnızca başlangıçta okur.

### 3. Geliştirici Sunucusunu Başlatın
Uygulamayı yerel olarak başlatmak için:
```bash
npm run dev
```
Ardından tarayıcınızda [http://localhost:3000](http://localhost:3000) adresine giderek uygulamayı test edebilirsiniz.

### Sorun giderme: "GEMINI_API_KEY bulunamadı"

1. Dosya yolu: `.env.local` mutlaka `irem_fal/package.json` ile aynı klasörde olmalı.
2. Değişken adı: `GEMINI_API_KEY` (boşluk veya tırnak kullanmayın).
3. Sunucuyu yeniden başlatın: `Ctrl+C` → `npm run dev`.
4. Üst klasörde fazladan `package-lock.json` varsa Next.js yanlış kök dizin seçebilir; bu proje `next.config.mjs` içinde `turbopack.root` ile düzeltilmiştir. Gerekirse kullanıcı klasörünüzdeki boş `package-lock.json` dosyasını silebilirsiniz.

---

## 🚀 Vercel Üzerinde Yayınlama (Deploy)

Bu proje Vercel altyapısına 100% uyumludur. Yayına almak için:

1. Projenizi bir GitHub/GitLab deposuna yükleyin.
2. [Vercel Dashboard](https://vercel.com/dashboard)'a gidin ve **Add New Project** seçeneğini tıklayın.
3. GitHub deponuzu bağlayın.
4. **Environment Variables (Ortam Değişkenleri)** sekmesine gelin:
   * **Key**: `GEMINI_API_KEY`
   * **Value**: *Google AI Studio'dan aldığınız API Anahtarı*
5. **Deploy** butonuna basın. Uygulamanız birkaç saniye içinde dünya çapında erişilebilir hale gelecektir!
