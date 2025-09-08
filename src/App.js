import logo from './logo.svg';
import './App.css';
import CocktailCarousel from './components/Carousel-Menu';
import Menu from './components/Menu';
import RecipeSubmission from './components/RecipeSubmission';

function App() {
  return (
    <div>
      <h1>Test Cocktail</h1>
      <Menu/>
      <CocktailCarousel />
      <RecipeSubmission />
    </div>
  );
}
export default App;
