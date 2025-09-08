import {useState, useEffect} from "react";
import CocktailCard from "./card";

function CocktailCarousel() {
  const [cocktails, setCocktails] = useState([]);

  useEffect (() => {
    async function fetchCocktails() {
      const response = await fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?f=s"); //f=m will give the cocktail starts with "b"
      const data = await response.json();
      
      setCocktails(data.drinks.slice(0,7));
      console.log(data)
    }

    fetchCocktails();
  },[]);

  return(

<div className="carousel">
  {cocktails.map((item) => (
    // <button
    //   key={item.idDrink}
    //   onClick={() => onSelect(item)}
    //   style={{ border: "none", background: "transparent" }}
    // >
      <CocktailCard name={item.strDrink} img={item.strDrinkThumb} />
    // </button>
  ))}
</div>
    
)}
export default CocktailCarousel;