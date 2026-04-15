import React, { useState } from "react";
import RecipeList from "./components/RecipeList";
import AddRecipe from "./components/AddRecipe";
import SuggestRecipes from "./components/SuggestRecipes";
import AiRecipe from "./components/AiRecipe";
import './App.css';

function App() {
  const [recipesUpdated, setRecipesUpdated] = useState(false);

  const handleRecipeSaved = () => {
    setRecipesUpdated(prev => !prev); // toggle to trigger refresh
  };

  return (
    <div className="App">
      <h1>Smart Cooking Assistant</h1>
      <AddRecipe />
      <SuggestRecipes />
      <RecipeList refreshTrigger={recipesUpdated} />
      <AiRecipe onRecipeSaved={handleRecipeSaved} />
    </div>
  );
}

export default App;
