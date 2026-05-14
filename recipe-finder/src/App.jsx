import { useState } from "react";

import SearchBar from "./components/SearchBar";
import RecipeCard from "./components/Recipecard";

import "./App.css";

function App() {

  const [search, setSearch] = useState("");

  const [recipes, setRecipes] = useState([]);

  const getRecipes = async () => {

    const response = await fetch(

      `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`

    );

    const data = await response.json();

    setRecipes(data.meals || []);

  };

  return (

    <div className="container">

      <h1>🍔 Recipe Finder</h1>

      <SearchBar
        search={search}
        setSearch={setSearch}
        getRecipes={getRecipes}
      />

      <div className="recipes">

        {recipes.length > 0 ? (

          recipes.map((recipe) => (

            <RecipeCard
              key={recipe.idMeal}
              recipe={recipe}
            />

          ))

        ) : (

          <h2>No Recipes Found</h2>

        )}

      </div>

    </div>

  );
}

export default App;