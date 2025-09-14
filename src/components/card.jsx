function CocktailCard({ name, img, onClick }) {
  return (
    <div className="card" onClick={onClick} style={{ cursor: "pointer", width: "170px" }}>
      <img
        src={img}
        alt={name}
        className="card-img img-fluid"
        style={{ height: "170px", width: "170px" }}
      />
      <p className="card-name text-center mt-2">{name}</p>
    </div>
  );
}

export default CocktailCard;