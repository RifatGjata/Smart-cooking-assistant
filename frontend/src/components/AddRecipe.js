import React, { useState } from "react";
import axios from "axios";

const AddRecipe = () => {
  const [title, setTitle] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [steps, setSteps] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/api/recipes", {
      title,
      ingredients: ingredients.split(","),
      steps: steps.split(",")
    })
    .then(() => {
      alert("Recipe added!");
      setTitle(""); setIngredients(""); setSteps("");
    })
    .catch(err => console.log(err));
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Recipe</h2>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" required/>
      <input value={ingredients} onChange={e => setIngredients(e.target.value)} placeholder="Ingredients (comma-separated)" required/>
      <input value={steps} onChange={e => setSteps(e.target.value)} placeholder="Steps (comma-separated)" required/>
      <button type="submit">Add</button>
    </form>
  );
};

export default AddRecipe;
