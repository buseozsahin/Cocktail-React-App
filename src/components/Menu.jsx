import whiskeyImg from "../assets/images/cocktail1.jpg"
import rumImg from "../assets/images/cocktail2.jpg"
import tequilaImg from "../assets/images/cocktail3.jpg"
import vodkaImg from "../assets/images/cocktail4.jpg"
import bourbonImg from "../assets/images/cocktail5.jpg"

function Menu({onSelect}) {
  const menuItems = [
    { name: "Whiskey", img: whiskeyImg},
    { name: "Rum", img: rumImg},
    { name: "Tequila", img: tequilaImg},
    { name: "Vodka", img: vodkaImg},
    { name: "Bourbon", img: bourbonImg},
  ];

  return (
    <section className="menu-selection">
      <ul className="menu-list">
        {menuItems.map((item) => (
          <li key={item.name} className="menu-item">
            <button onClick={() => onSelect(item.img)} style={{border:"none", background:"transparent"}}>
              <img src={item.img} alt={item.name} className="menu-img" width="170" height="170"/>
              <p className="menu-label">{item.name}</p>
            </button>
          </li>
          ))}
      </ul>
    </section>
  );
}

export default Menu;