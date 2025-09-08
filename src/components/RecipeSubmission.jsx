function RecipeSubmission() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your cocktail has been submitted!");
  };

  return (
    <section className="submission-form">
      <h2>Create & Save Your Cocktail</h2>
      <h1>Create and save your own cocktail recipes so you can come back and make them again anytime</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <lable>Cocktail Name</lable>
          <input type="text"/>
        </div>
        <div>
          <lable>Intesity</lable>
          <input type="text"/>
        </div>
        <div>
          <lable>Flavor</lable>
          <input type="text"/>
        </div>
        <div>
          <lable>Recipe</lable>
          <input type="text"/>
        </div>
        <div>
          <button type="submit">Submit</button>
        </div>
      </form>
    </section>
  );
}
export default RecipeSubmission;