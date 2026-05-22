import { createGeminiClient, getGeminiApiKey } from "../../../lib/gemini.js";
import { buildChatSystemInstruction } from "../../../lib/falci-persona.js";

export async function POST(request) {
  try {
    if (!getGeminiApiKey()) {
      return Response.json(
        { error: "GEMINI_API_KEY bulunamadı. Proje kökünde .env.local oluşturun (GEMINI_API_KEY=...), sunucuyu yeniden başlatın." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { messages, name, gender, relationship, work, wish } = body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return Response.json(
        { error: "Geçersiz konuşma geçmişi." },
        { status: 400 }
      );
    }

    const ai = createGeminiClient();

    // Format chat messages into Gemini SDK structure
    // Gemini roles: 'user', 'model'
    const contents = messages.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    const systemInstruction = buildChatSystemInstruction({
      name,
      gender,
      relationship,
      work,
      wish,
    });

    // Call gemini-2.5-flash
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction
      }
    });

    const reply = response.text;

    return Response.json({ reply });

  } catch (error) {
    console.error("Error in chat route:", error);
    return Response.json(
      { error: error.message || "Sohbet sırasında teknik bir sorun oluştu." },
      { status: 500 }
    );
  }
}
