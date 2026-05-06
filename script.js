const mealsContainer =
  document.getElementById("mealsContainer");

const API_URL =
  "https://api.freeapi.app/api/v1/public/meals";

async function fetchMeals() {

  try {

    const response = await fetch(API_URL);

    const result = await response.json();

    const meals =
      result.data.data;

    mealsContainer.innerHTML = "";

    meals.forEach((meal) => {

      const mealName =
        meal.strMeal;

      const mealImage =
        meal.strMealThumb;

      const category =
        meal.strCategory;

      const area =
        meal.strArea;

      const instructions =
        meal.strInstructions;

      const card =
        document.createElement("div");

      card.className =
        "bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300";

      card.innerHTML = `

        <img
          src="${mealImage}"
          alt="${mealName}"
          class="w-full h-[250px] object-cover"
        />

        <div class="p-5">

          <h2 class="text-2xl font-bold mb-2">
            ${mealName}
          </h2>

          <p class="text-orange-500 font-semibold">
            ${category}
          </p>

          <p class="text-gray-500 mb-4">
            ${area}
          </p>

          <p class="text-gray-600 line-clamp-4">
            ${instructions}
          </p>

        </div>
      `;

      mealsContainer.appendChild(card);
    });

  } catch (error) {

    mealsContainer.innerHTML = `
      <p class="text-red-500 text-2xl">
        Failed to load meals
      </p>
    `;

    console.log(error);
  }
}

fetchMeals();