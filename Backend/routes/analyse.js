const express = require("express");
const router = express.Router();

const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

router.post("/", async (req, res) => {
  try {
    const { transcript } = req.body;

    if (!transcript) {
      return res.status(400).json({
        error: "Transcript is required",
      });
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      temperature: 0,
      messages: [
        {
          role: "system",
          content: `
You are a sales coach.

Analyze the transcript and identify:
- buying_interest
- objection
- confusion

Return ONLY valid JSON.

Format:

{
  "signals":[
    {
      "type":"buying_interest",
      "quote":"exact quote",
      "tip":"one line coaching tip"
    }
  ]
}
`,
        },
        {
          role: "user",
          content: transcript,
        },
      ],
    });

    let content =
      completion.choices[0].message.content;

    content = content
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const result = JSON.parse(content);

    res.json(result);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Failed to analyze transcript",
      message: error.message,
    });
  }
});

module.exports = router;