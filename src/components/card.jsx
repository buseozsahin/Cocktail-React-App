function CocktailCard({ name, img }) {
  return (
    <div className="card">
      <img src={img} alt={name} className="card-img" height="170" weight="170"/>
      <p className="card-name">{name}</p>
    </div>
  );
}

export default CocktailCard;