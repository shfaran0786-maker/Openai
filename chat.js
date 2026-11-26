export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "صرف POST درخواست قابلِ قبول ہے۔" });
  const { message } = req.body || {};
  if (!message || typeof message !== "string") return res.status(400).json({ error: "پیغام لکھیں۔" });
  if (!process.env.OPENAI_API_KEY) return res.status(500).json({ error: "Vercel میں OPENAI_API_KEY سیٹ نہیں ہے۔" });
  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${process.env.OPENAI_API_KEY}` },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
        instructions: "آپ Farhan AI ہیں، ایک دوستانہ ذاتی معاون۔ صارف سے بنیادی طور پر اردو میں بات کریں، مگر English بھی سمجھیں۔ مختصر، مددگار اور محفوظ جواب دیں۔ آپ فون کی دوسری ایپس کو خود نہیں کھول سکتے؛ اس بارے میں غلط دعویٰ نہ کریں۔",
        input: message
      })
    });
    const data = await response.json();
    if (!response.ok) return res.status(response.status).json({ error: data.error?.message || "AI سروس میں مسئلہ ہے۔" });
    const reply = (data.output || []).flatMap(x => x.content || []).filter(x => x.type === "output_text").map(x => x.text).join("\n").trim();
    return res.status(200).json({ reply: reply || "معذرت، مجھے جواب نہیں ملا۔" });
  } catch (e) { return res.status(500).json({ error: "سرور سے رابطہ نہیں ہو سکا۔" }); }
}