import React, { useEffect, useState } from "react";
import axios from "axios";

const RecipeList = ({ refreshTrigger }) => { // add refreshTrigger prop
  const [recipes, setRecipes] = useState([]);

  // Fetch all recipes from backend
  const fetchRecipes = () => {
    axios.get("http://localhost:5000/api/recipes")
      .then(res => {
        console.log("Fetched recipes:", res.data);
        setRecipes(res.data);
      })
      .catch(err => console.log("Fetch error:", err));
  };

  // Fetch recipes on mount and whenever refreshTrigger changes
  useEffect(() => {
    fetchRecipes();
  }, [refreshTrigger]);

  // Delete a recipe
  const handleDelete = (id) => {
    const cleanId = id.trim();
    axios.delete(`http://localhost:5000/api/recipes/${cleanId}`)
      .then(() => setRecipes(prev => prev.filter(r => r._id !== cleanId)))
      .catch(err => console.log("Delete error:", err));
  };

  return (
    <div>
      <h2>Recipes</h2>
      {recipes.length === 0 && <p>No recipes yet!</p>}
      <ul>
        {recipes.map(r => (
          <li key={r._id} style={{ border: "1px solid #4fc3a1", padding: "10px", marginBottom: "10px", borderRadius: "5px" }}>
            <h3 style={{ color: "#00796b" }}>{r.title}</h3>
            <p><strong>Ingredients:</strong> {r.ingredients.join(", ")}</p>
            <p><strong>Steps:</strong> {r.steps.join(" → ")}</p>
            <button 
              onClick={() => handleDelete(r._id)} 
              style={{ backgroundColor: "#4fc3a1", color: "white", border: "none", padding: "5px 10px", cursor: "pointer", borderRadius: "3px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecipeList;
