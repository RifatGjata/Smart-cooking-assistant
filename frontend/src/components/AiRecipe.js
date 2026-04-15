import React, { useState } from "react";
import axios from "axios";

const AiRecipe = ({ onRecipeSaved }) => { // accept the prop
  const [input, setInput] = useState("");
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (e) => {
    e.preventDefault();
    const ingredients = input.split(",").map(i => i.trim());
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/ai-recipes", { ingredients });
      setRecipe(res.data);
    } catch (err) {
      console.error(err);
      alert("Error generating recipe. Check console.");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!recipe) return;

    try {
      await axios.post("http://localhost:5000/api/recipes", {
        title: recipe.title,
        ingredients: recipe.ingredients,
        steps: recipe.steps,
      });

      alert("Recipe saved!");
      setRecipe(null);
      setInput("");

      if (onRecipeSaved) onRecipeSaved(); // notify App.js to refresh the list
    } catch (err) {
      console.error(err);
      alert("Error saving recipe. Check console.");
    }
  };

  return (
    <div>
      <h2>AI Recipe Generator</h2>
      <form onSubmit={handleGenerate}>
        <input
          type="text"
          placeholder="Enter ingredients, comma-separated"
          value={input}
          onChange={e => setInput(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Generating..." : "Generate AI Recipe"}
        </button>
      </form>

      {recipe && (
        <div style={{ marginTop: "1em" }}>
          <h3>{recipe.title}</h3>
          <p><strong>Ingredients:</strong> {recipe.ingredients.join(", ")}</p>
          <p><strong>Steps:</strong> {recipe.steps.join(" → ")}</p>
          <button onClick={handleSave} style={{ marginTop: "0.5em" }}>
            Save Recipe
          </button>
        </div>
      )}
    </div>
  );
};

export default AiRecipe;
