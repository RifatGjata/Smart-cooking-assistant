const express = require("express");
const router = express.Router();
const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

router.post("/", async (req, res) => {
  const { ingredients } = req.body;

  if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
    return res.status(400).json({ error: "Ingredients must be a non-empty array" });
  }

  try {
    const prompt = `Create a simple recipe using these ingredients: ${ingredients.join(
      ", "
    )}. Return JSON only like this format:
{
"title": "Recipe Title",
"ingredients": ["item1", "item2"],
"steps": ["step1", "step2"]
}`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 400,
      temperature: 0.7,
    });

    let aiText = completion.choices[0].message.content;

    // Strip code blocks if AI returned ```json ... ```
    aiText = aiText.replace(/```json|```/g, "").trim();

    let aiRecipe;
    try {
      aiRecipe = JSON.parse(aiText);
    } catch (err) {
      // fallback: wrap entire AI text in steps
      aiRecipe = { title: "AI Recipe", ingredients, steps: [aiText] };
    }

    res.json(aiRecipe);
  } catch (err) {
    console.error("OpenAI error:", err);
    res.status(500).json({ error: "Failed to generate recipe" });
  }
});

module.exports = router;
