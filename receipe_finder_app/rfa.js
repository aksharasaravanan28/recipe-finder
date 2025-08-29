async function getRecipes() {
  const query = document.getElementById("query").value;
  if (!query) return alert("Enter an ingredient!");

  const url = `https://api.spoonacular.com/recipes/complexSearch?query=${query}&number=6&apiKey=c310546b1a09433c93fbdc9074fdab8f`;
  const res = await fetch(url);
  const data = await res.json();

  const recipesEl = document.getElementById("recipes");
  recipesEl.innerHTML = "";

  data.results.forEach(r => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${r.image}" alt="${r.title}">
      <h3>${r.title}</h3>
      <a href="https://spoonacular.com/recipes/${r.title.replace(/\s+/g, "-")}-${r.id}" target="_blank">View Recipe</a>
    `;
    recipesEl.appendChild(card);
  });
}
