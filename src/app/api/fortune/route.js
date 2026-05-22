import { createGeminiClient, getGeminiApiKey } from "../../../lib/gemini.js";
import { buildFortuneSystemInstruction } from "../../../lib/falci-persona.js";

// Helper function to extract base64 components from data URL
function parseBase64Image(dataUrl) {
  const matches = dataUrl.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
  if (!matches || matches.length !== 3) {
    throw new Error('Geçersiz resim formatı');
  }
  return {
    mimeType: matches[1],
    data: matches[2]
  };
}

export async function POST(request) {
  try {
    if (!getGeminiApiKey()) {
      return Response.json(
        { error: "GEMINI_API_KEY bulunamadı. Proje kökünde .env.local oluşturun (GEMINI_API_KEY=...), sunucuyu yeniden başlatın." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { name, gender, relationship, work, wish, images } = body;

    if (!images || !Array.isArray(images) || images.length === 0) {
      return Response.json(
        { error: "Lütfen en az bir kahve falı fotoğrafı yükleyin." },
        { status: 400 }
      );
    }

    const ai = createGeminiClient();
    
    // Parse uploaded image parts for Gemini API
    const imageParts = images.map(imgDataUrl => {
      const parsed = parseBase64Image(imgDataUrl);
      return {
        inlineData: {
          data: parsed.data,
          mimeType: parsed.mimeType
        }
      };
    });

    const systemInstruction = buildFortuneSystemInstruction({
      name,
      gender,
      relationship,
      work,
      wish,
    });

    // Call gemini-2.5-flash which is extremely fast and perfect for image reasoning
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        systemInstruction,
        ...imageParts,
        "Lütfen bu kahve fincanı resimlerini analiz et ve Türkçe olarak fal yorumunu JSON formatında çıkar."
      ],
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    
    // Parse response
    let parsedReading;
    try {
      parsedReading = JSON.parse(text);
    } catch (e) {
      console.error("JSON parsing error on Gemini response:", text);
      // Fallback in case response had minor formatting issues
      return Response.json({
        error: "Yapay zeka yanıtı ayrıştırılamadı. Lütfen tekrar deneyin.",
        rawText: text
      }, { status: 500 });
    }

    return Response.json({ reading: parsedReading });

  } catch (error) {
    console.error("Error in fortune route:", error);
    return Response.json(
      { error: error.message || "Fal yorumlanırken teknik bir sorun oluştu." },
      { status: 500 }
    );
  }
}
