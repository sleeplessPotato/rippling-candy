export async function summarizeCaption(caption: string): Promise<string> {
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'llama3-8b-8192',
      messages: [
        {
          role: 'system',
          content:
            'Anda adalah asisten humas. Buat ringkasan maksimal 2 kalimat dari caption kegiatan berikut dengan gaya formal dan informatif.',
        },
        { role: 'user', content: caption },
      ],
      max_tokens: 150,
    }),
  });
  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? 'Tidak ada ringkasan.';
}
