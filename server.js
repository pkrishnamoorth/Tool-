const express = require("express");
const cors = require("cors");
// Node.js 18+ has fetch built-in globally — no need for node-fetch

const app = express();

app.use(cors());
app.use(express.json());

// Serve all static files from the project root directory
app.use(express.static(__dirname));

const API_KEY = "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";

app.post("/chat", async (req, res) => {

  const message = req.body.message;

  if (!message) {
    return res.status(400).json({ error: "No message provided" });
  }

  try {

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + API_KEY
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "system",
              content: "You are a helpful AI assistant for students. Answer questions about academics, career guidance, study tips, and general knowledge. Be concise and friendly."
            },
            { role: "user", content: message }
          ]
        })
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      console.error("Groq API Error:", errText);
      return res.status(500).json({ error: "AI API returned an error: " + response.status });
    }

    const data = await response.json();
    res.json(data);

  } catch (error) {
    console.error("Server error:", error.message);
    res.status(500).json({ error: "AI request failed: " + error.message });
  }

});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`\n✅ Server running at http://localhost:${PORT}`);
  console.log(`📖 Open http://localhost:${PORT}/index.html in your browser\n`);
});