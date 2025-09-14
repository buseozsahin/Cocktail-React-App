import './App.css';
import CocktailCarousel from './components/Carousel-Menu';
import Menu from './components/Menu';
import RecipeSubmission from './components/RecipeSubmission';
import CocktailRecipe from './components/Cocktail-Detail';
import React, { useState } from "react";
import Header from './components/Header';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
const [selectedCocktail, setSelectedCocktail] = useState(null);

  return (
    <div>
      <Header onHomeClick={() => setSelectedCocktail(null)} />

      {!selectedCocktail ? (
        <>
          <Menu />
          <CocktailCarousel onSelectCocktail={setSelectedCocktail} />
          <RecipeSubmission />
        </>
      ) : (
        <CocktailRecipe cocktail={selectedCocktail} />
      )}
    </div>
  );
}
export default App;
