const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

export async function explainTopic(topic: string): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not set.");
  }

  const prompt = `You are a helpful study assistant. Explain the topic "${topic}" in clear, simple terms suitable for a student. 
  
  Guidelines:
  - Use plain language, avoid complex jargon
  - Keep it concise but informative (3-5 short paragraphs)
  - Start with a one-sentence definition
  - Include a real-world example or analogy if helpful
  - End with why this topic matters
  
  Explain the topic now:`;

  const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 600,
      },
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(
      `Gemini API error: ${response.status} - ${JSON.stringify(error)}`
    );
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    throw new Error("No explanation returned from AI.");
  }

  return text.trim();
}
