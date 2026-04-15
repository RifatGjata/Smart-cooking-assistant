import React, { useState } from "react";
import axios from "axios";

const SuggestRecipes = () => {
  const [input, setInput] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const handleSuggest = (e) => {
    e.preventDefault();
    const ingredients = input.split(",").map(i => i.trim());

    axios.post("http://localhost:5000/api/recipes/suggest", { ingredients })
      .then(res => setSuggestions(res.data))
      .catch(err => console.log(err));
  };

  return (
    <div>
      <h2>Suggest Recipes</h2>
      <form onSubmit={handleSuggest}>
        <input
          type="text"
          placeholder="Enter ingredients, comma-separated"
          value={input}
          onChange={e => setInput(e.target.value)}
          required
        />
        <button type="submit">Suggest</button>
      </form>

      {suggestions.length > 0 && (
        <ul>
          {suggestions.map(r => (
            <li key={r._id}>
              <h3>{r.title}</h3>
              <p>Ingredients: {r.ingredients.join(", ")}</p>
              <p>Steps: {r.steps.join(" → ")}</p>
            </li>
          ))}
        </ul>
      )}
      {suggestions.length === 0 && <p>No suggestions yet!</p>}
    </div>
  );
};

export default SuggestRecipes;
