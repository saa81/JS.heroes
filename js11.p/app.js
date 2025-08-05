const heroes = [
  { name: "Луна", color: "blue", page: "luna.html" },
  { name: "Солнце", color: "gold", page: "sun.html" },
  { name: "Тень", color: "gray", page: "ten.html" }
];

const colors = ['Все', 'blue', 'gold', 'gray']

const controls = document.getElementById('controls');

colors.forEach(color => {
    const btn = document.createElement("button");

    btn.textContent = color === "Все" ? "Все" :  `Цвет: ${color}`;

    btn.addEventListener("click", () => {
        if (color === 'Все'){
            renderCards();
        } else {
            renderCards(color);
        }
    });

    controls.appendChild(btn);
})


function renderCards(filterColor) {
  console.log("Функция renderCards вызвалась с фильтром:", filterColor);
  const forest = document.getElementById("forest");
  forest.innerHTML = "";

  const visibleHeroes = filterColor
    ? heroes.filter(hero => hero.color === filterColor)
    : heroes;

    visibleHeroes.forEach(hero => {
    const card = document.createElement("div");
    card.textContent = hero.name;
    card.style.backgroundColor = hero.color;

    card.style.padding = "10px";
    card.style.margin = "5px";
    card.style.borderRadius = "8px";
    card.style.color = "white";
    card.style.cursor = "pointer";

    card.addEventListener("click", () => {
      console.log(`Клик по герою: ${hero.name}`);
      window.location.href = hero.page;
    });

    forest.appendChild(card);
  });
}
renderCards();