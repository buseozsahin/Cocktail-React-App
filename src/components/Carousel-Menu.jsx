import { useState, useEffect } from "react";
import CocktailCard from "./card";

function CocktailCarousel({ onSelectCocktail }) {
  const [cocktails, setCocktails] = useState([]);

  useEffect(() => {
    async function fetchCocktails() {
      const response = await fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?f=s");
      const data = await response.json();
      setCocktails(data.drinks.slice(0, 7));
    }
    fetchCocktails();
  }, []);

  return (
    <div className="carousel">
      {cocktails.map((item) => (
        <CocktailCard
          key={item.idDrink}
          name={item.strDrink}
          img={item.strDrinkThumb}
          onClick={() => onSelectCocktail(item)}
        />
      ))}
    </div>
  );
}

export default CocktailCarousel;