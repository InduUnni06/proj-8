function RecipeCard({ recipe }) {

  return (

    <div className="card">

      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
      />

      <h2>{recipe.strMeal}</h2>

      <p>{recipe.strCategory}</p>

    </div>

  );
}

export default RecipeCard;