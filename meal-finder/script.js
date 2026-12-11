var allMeals = [];      
var latestSearch = 0;   
var searchForm = document.getElementById("searchForm");
var showAllBtn = document.getElementById("showAllBtn");
var showArea = document.getElementById("showArea");
var message = document.getElementById("message");


searchForm.addEventListener("submit", function (event) {
    event.preventDefault();
    searchMeal();
});

showAllBtn.addEventListener("click", showAll);

function searchMeal() {
    var typedText = document.getElementById("mealBox").value.trim();
    var count = Number(document.getElementById("countBox").value);

   
    allMeals = [];
    showArea.textContent = "";
    showAllBtn.disabled = true;
    latestSearch++;
    var thisSearch = latestSearch;

    if (typedText === "") {
        message.textContent = "Please type a meal name.";
        return;
    }
    if (!Number.isInteger(count) || count < 1) {
        message.textContent = "Please enter how many results you want (1 or more).";
        return;
    }

    message.textContent = "Searching...";
    var url = "https://www.themealdb.com/api/json/v1/1/search.php?s=" + encodeURIComponent(typedText);

    fetch(url)
        .then(function (res) {
            if (!res.ok) {
                throw new Error("Request failed");
            }
            return res.json();
        })
        .then(function (data) {
            if (thisSearch !== latestSearch) return;

            if (!data.meals) {
                message.textContent = 'No meal found for "' + typedText + '".';
                return;
            }
            allMeals = data.meals;
            display(count);
            window.scrollTo({ top: 0, behavior: "smooth" });
        })
        .catch(function () {
            if (thisSearch !== latestSearch) return;
            message.textContent = "Something went wrong. Check your internet and try again.";
        });
}


function display(count) {
    showArea.textContent = "";
    var total = Math.min(count, allMeals.length);

    for (var i = 0; i < total; i++) {
        showArea.appendChild(createCard(allMeals[i]));
    }

    message.textContent = "Showing " + total + " of " + allMeals.length + " meals";
    showAllBtn.disabled = total >= allMeals.length;
}

function showAll() {
    display(allMeals.length);
}

function createCard(meal) {
    var column = document.createElement("div");
    column.className = "col-12 col-md-6 col-lg-4";

    column.innerHTML = `
        <div class="glass meal-card h-100">
            <img src="${meal.strMealThumb}" alt="">
            <div class="p-3">
                <span class="badge text-bg-light mb-2">Meal ID: ${meal.idMeal}</span>
                <h5 class="fw-bold">Meal Name: <span class="meal-name"></span></h5>
                <p class="mb-2">Meal Title: <span class="meal-title"></span></p>
                <h6 class="fw-bold">Cooking Instructions:</h6>
                <div class="instructions"></div>
            </div>
        </div>`;

  
    column.querySelector("img").alt = meal.strMeal;
    column.querySelector(".meal-name").textContent = meal.strMeal;
    column.querySelector(".meal-title").textContent = meal.strMeal;
    column.querySelector(".instructions").textContent = meal.strInstructions || "Not available";

    return column;
}
