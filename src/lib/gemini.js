import { GoogleGenAI } from "@google/genai";

export function getGeminiApiKey() {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return null;
  }
  return apiKey;
}

export function createGeminiClient() {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY bulunamadı. Proje kökünde .env.local dosyası oluşturup anahtarı ekleyin, ardından geliştirme sunucusunu yeniden başlatın."
    );
  }
  return new GoogleGenAI({ apiKey });
}
