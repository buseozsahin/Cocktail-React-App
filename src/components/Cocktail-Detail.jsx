function CocktailRecipe({cocktail}) {
  if (!cocktail) return null;

  const ingredients = [];
  
  for (let i = 1; i <= 15; i++) {
    const ingredient = cocktail[`strIngredient${i}`];
    const measure = cocktail[`strMeasure${i}`];

    if(ingredient) {
      ingredients.push(`${measure || ""} ${ingredient}`.trim());
    }
  }

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-4">
          <img
            src={cocktail.strDrinkThumb}
            alt={cocktail.strDrink}
            className="img"
            height={420}
            width={420}
          />
        </div>

        <div className="col-md-8">
          <h2>{cocktail.strDrink}</h2>

          <h4>Ingredients</h4>
          <ul>
            {ingredients.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <p>{cocktail.strInstructions}</p>
        </div>
      </div>
    </div>
  );
}

export default CocktailRecipe;