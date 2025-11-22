//============================================================================(Variables)====================================================================================
let meals = [];
let mealArea = [];
let mealIngredient = [];
let categoryList = [];
const mainRowData = document.getElementById("mainRowData");
const rowDetails = document.getElementById("rowDetails");
const rowCategory = document.getElementById("rowCategory");
const rowArea = document.getElementById("rowArea");
const rowIngredient = document.getElementById("rowIngredient");
const detailsSection = document.getElementById("detailsSection");
const areaSection = document.getElementById("areaSection");
const categorySection = document.getElementById("categorySection");
const ingredientsSection = document.getElementById("ingredientsSection");
const contactSection = document.getElementById("contactSection");
const homeSection = document.getElementById("homeSection");
const closeNav = document.getElementById("closeNav");
const leftNav = document.getElementById("leftNav");
const rightNav = document.getElementById("rightNav");
const searchNameInput = document.getElementById("searchNameInput");
const searchLetterInput = document.getElementById("searchLetterInput");
const searchInputs = document.getElementById("searchInputs");
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const telInput = document.getElementById("telInput");
const ageInput = document.getElementById("ageInput");
const passInput = document.getElementById("passInput");
const repassInput = document.getElementById("repassInput");
const submitBtn = document.getElementById("submitBtn");
const spinner = document.querySelector(".spinner");

//===========================================================================(Meals Functions)================================================================================

async function getMeals(meal = "") {
  try {
    spinner.classList.remove("d-none");
    let res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${meal}`
    );
    let data = await res.json();
    meals = data.meals;

    if (!meals) {
      mainRowData.innerHTML = `<h2 class="text-white text-center">No meals found</h2>`;
      return;
    }
    displayMeals(meals);
    spinner.classList.add("d-none");
  } catch (error) {
    alert(error);
  }
}

async function getMealsByLetter(letter) {
  if (!letter) {
    mainRowData.classList.add("d-none");
    return;
  }
  try {
    spinner.classList.remove("d-none");
    let res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`
    );
    let data = await res.json();
    meals = data.meals;
    if (!meals) {
      mainRowData.innerHTML = `<h2 class="text-white text-center">No meals found</h2>`;
      return;
    }
    displayMeals(meals);
    spinner.classList.add("d-none");
  } catch (error) {
    alert(error);
  }
}

function displayMeals(meals) {
  let box = "";
  for (let i = 0; i < meals.length; i++) {
    box += `
      <div class="col-md-3 meal">
        <div class="image overflow-hidden" onclick="getMealDetails('${meals[i].idMeal}')">
          <img src="${meals[i].strMealThumb}" class="w-100 rounded-3" alt="${meals[i].strMeal}" />
          <div class="layer d-flex align-items-center">
            <h3 class="ms-2">${meals[i].strMeal}</h3>
          </div>
        </div>
      </div>`;
  }
  mainRowData.innerHTML = box;
}

async function getMealDetails(id) {
  try {
    spinner.classList.remove("d-none");
    let res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );
    let data = await res.json();
    if (data.meals && data.meals.length > 0) {
      displayDetails(data.meals[0]);
      spinner.classList.add("d-none");
    }
  } catch (error) {
    alert(error);
  }
}

function displayDetails(meal) {
  detailsSection.classList.remove("d-none");
  homeSection.classList.add("d-none");

  let innerTag = "";
  if (meal.strTags)
    innerTag = `<li class="m-2 text-dark p-1 bg-danger rounded-3">${meal.strTags}</li>`;

  let ingredientsList = "";
  for (let i = 1; i <= 20; i++) {
    let ingredient = meal[`strIngredient${i}`];
    let measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient !== "") {
      ingredientsList += `<li class="m-2 p-1 rounded-3">${measure} ${ingredient}</li>`;
    }
  }

  rowDetails.innerHTML = `
    <div class="col-md-4">
      <div class="image">
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}" class="w-100 rounded-3" />
      </div>
      <h2>${meal.strMeal}</h2>
    </div>
    <div class="col-md-8">
      <div class="details-content">
        <div class="content-header">
          <h2>Instructions</h2>
          <p>${meal.strInstructions}</p>
        </div>
        <div class="content-body mt-3">
          <h3><span class="fw-bold pe-2">Area :</span>${meal.strArea}</h3>
          <h3><span class="fw-bold pe-2">Category :</span>${meal.strCategory}</h3>
          <h3><span class="fw-bold">Recipes :</span></h3>
          <ul class="list-unstyled d-flex flex-wrap">${ingredientsList}</ul>
          <div class="content-footer">
            <h3><span class="fw-bold">Tags :</span></h3>
            <ul class="tags list-unstyled d-flex flex-wrap">${innerTag}</ul>
            <div class="details-btns mt-4">
              <button class="btn btn-success"><a target="_blank" href="${meal.strSource}">Source</a></button>
              <button class="btn btn-danger"><a target="_blank" href="${meal.strYoutube}">Youtube</a></button>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

//========================================================================(Category Functions )=================================================================================

async function getCategoriesList() {
  try {
    spinner.classList.remove("d-none");
    let res = await fetch(
      "https://www.themealdb.com/api/json/v1/1/categories.php"
    );
    let data = await res.json();
    if (res.ok) {
      categoryList = data.categories;
      displayCategories(categoryList);
      spinner.classList.add("d-none");
    }
  } catch (error) {
    alert("Error fetching categories: " + error);
  }
}

function displayCategories(categories) {
  let box = "";
  for (let i = 0; i < 14; i++) {
    box += `
       <div class="col-md-3 meal ">
            <div onclick="getMealsByCategory('${
              categories[i].strCategory
            }')" class="image overflow-hidden">
              <img
                src="${categories[i].strCategoryThumb}"
                class="w-100 rounded-3"
                alt=""
              />
              <div class="layer d-flex flex-column text-center align-items-center">
                <h3 class="ms-2 mt-1">${categories[i].strCategory}</h3>
                <p>${categories[i].strCategoryDescription
                  .split(" ")
                  .slice(" ", 20)
                  .join(" ")}</p>
              </div>
            </div>
          </div>`;
  }
  rowCategory.innerHTML = box;
}
async function getMealsByCategory(category) {
  try {
    spinner.classList.remove("d-none");
    let res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
    );
    let data = await res.json();
    meals = data.meals;

    if (!meals) {
      mainRowData.innerHTML = `<h2 class="text-white text-center">No meals found</h2>`;
      return;
    }

    displayMeals(meals);
    spinner.classList.add("d-none");
    mainRowData.classList.remove("d-none");
    searchInputs.classList.add("d-none");
    categorySection.classList.add("d-none");
    homeSection.classList.remove("d-none");
  } catch (error) {
    alert(error);
  }
}
getCategoriesList();
//========================================================================(Area Functions)=====================================================================================

async function getAreaList() {
  try {
    spinner.classList.remove("d-none");
    let res = await fetch(
      "https://www.themealdb.com/api/json/v1/1/list.php?a=list"
    );
    let data = await res.json();
    if (res.ok) {
      mealArea = data.meals;
      displayAreaList();
      spinner.classList.add("d-none");
    }
  } catch (error) {
    alert(error);
  }
}

function displayAreaList() {
  let box = "";
  for (let i = 0; i < mealArea.length; i++) {
    box += `
      <div class="col-md-3">
        <div class="area-content" onclick="getMealsByArea('${mealArea[i].strArea}')">
          <i class="fa-solid fa-house-laptop fa-4x"></i>
          <h3>${mealArea[i].strArea}</h3>
        </div>
      </div>`;
  }
  rowArea.innerHTML = box;
}

async function getMealsByArea(area) {
  try {
    spinner.classList.remove("d-none");
    let res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
    );
    let data = await res.json();
    meals = data.meals;

    if (!meals) {
      mainRowData.innerHTML = `<h2 class="text-white text-center">No meals found</h2>`;
      return;
    }
    displayMeals(meals);
    spinner.classList.add("d-none");
    mainRowData.classList.remove("d-none");
    searchInputs.classList.add("d-none");
    areaSection.classList.add("d-none");
    homeSection.classList.remove("d-none");
  } catch (error) {
    alert(error);
  }
}

//=====================================================================(Ingredients Functions )================================================================================

async function getIngredientsList() {
  try {
    spinner.classList.remove("d-none");
    let res = await fetch(
      "https://www.themealdb.com/api/json/v1/1/list.php?i=list"
    );
    let data = await res.json();
    if (res.ok) {
      mealIngredient = data.meals;
      DisplayIngredients();
      spinner.classList.add("d-none");
    }
  } catch (error) {
    alert("Error fetching ingredients: " + error);
  }
}

function DisplayIngredients() {
  if (!mealIngredient) {
    rowIngredient.innerHTML = `<h2 class="text-white text-center">No ingredients found</h2>`;
    return;
  }

  let box = "";
  for (let i = 0; i < 20; i++) {
    box += `
      <div class="col-md-3">
        <div class="ingredients-content" onclick="getMealsByIngredient('${
          mealIngredient[i].strIngredient
        }')">
          <i class="fa-solid fa-drumstick-bite fa-4x"></i>
          <h3>${mealIngredient[i].strIngredient}</h3>
          <p>${mealIngredient[i].strDescription
            .split(" ")
            .slice(0, 20)
            .join(" ")}</p>
        </div>
      </div>`;
  }

  rowIngredient.innerHTML = box;
}
async function getMealsByIngredient(ingredient) {
  try {
    spinner.classList.remove("d-none");
    let res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
    );
    let data = await res.json();
    meals = data.meals;

    if (!meals) {
      mainRowData.innerHTML = `<h2 class="text-white text-center">No meals found</h2>`;
      return;
    }

    displayMeals(meals);
    spinner.classList.add("d-none");
    mainRowData.classList.remove("d-none");
    searchInputs.classList.add("d-none");
    categorySection.classList.add("d-none");
    homeSection.classList.remove("d-none");
    ingredientsSection.classList.add("d-none");
  } catch (error) {
    alert(error);
  }
}

//==========================================================================(Events)===========================================================================================

leftNav.addEventListener("click", (e) => {
  switch (e.target.innerText) {
    case "Search":
      homeSection.classList.remove("d-none");
      searchInputs.classList.remove("d-none");
      categorySection.classList.add("d-none");
      ingredientsSection.classList.add("d-none");
      areaSection.classList.add("d-none");
      contactSection.classList.add("d-none");
      mainRowData.classList.add("d-none");
      detailsSection.classList.add("d-none");
      break;
    case "Categories":
      categorySection.classList.remove("d-none");
      homeSection.classList.add("d-none");
      ingredientsSection.classList.add("d-none");
      searchInputs.classList.add("d-none");
      areaSection.classList.add("d-none");
      contactSection.classList.add("d-none");
      detailsSection.classList.add("d-none");
      break;
    case "Area":
      homeSection.classList.add("d-none");
      categorySection.classList.add("d-none");
      ingredientsSection.classList.add("d-none");
      searchInputs.classList.add("d-none");
      areaSection.classList.remove("d-none");
      contactSection.classList.add("d-none");
      detailsSection.classList.add("d-none");
      getAreaList();
      break;
    case "Ingredients":
      categorySection.classList.add("d-none");
      homeSection.classList.add("d-none");
      ingredientsSection.classList.remove("d-none");
      searchInputs.classList.add("d-none");
      areaSection.classList.add("d-none");
      contactSection.classList.add("d-none");
      detailsSection.classList.add("d-none");
      DisplayIngredients();
      break;
    case "Contact Us":
      categorySection.classList.add("d-none");
      homeSection.classList.add("d-none");
      ingredientsSection.classList.add("d-none");
      searchInputs.classList.add("d-none");
      areaSection.classList.add("d-none");
      contactSection.classList.remove("d-none");
      detailsSection.classList.add("d-none");
      break;
  }
});

searchNameInput.addEventListener("input", function () {
  let term = searchNameInput.value;
  if (!term) {
    mainRowData.classList.add("d-none");
    return;
  }
  getMeals(term);
  mainRowData.classList.remove("d-none");
});

searchLetterInput.addEventListener("input", function () {
  let letter = this.value;
  if (!letter) {
    mainRowData.classList.add("d-none");
    return;
  }
  getMealsByLetter(letter);
  mainRowData.classList.remove("d-none");
});

//............................. Navbar...................................

closeNav.addEventListener("click", () => {
  const li = document.querySelectorAll("nav ul li.nav-links");
  if (closeNav.classList.contains("fa-x")) {
    closeNav.classList.replace("fa-x", "fa-align-justify");
    leftNav.style.transform = "translateX(-250px)";
    rightNav.style.transform = "translateX(-255px)";
    li.forEach((ele) => {
      ele.style.removeProperty("transform");
      ele.style.removeProperty("opacity");
      ele.style.removeProperty("transition-delay");
    });
  } else {
    closeNav.classList.replace("fa-align-justify", "fa-x");
    leftNav.style.transform = "translateX(0)";
    rightNav.style.transform = "translateX(0px)";
    li.forEach((ele) => {
      ele.style.transition = "all 0.8s 0.3s";
      ele.style.opacity = "1";
      ele.style.transform = "translateY(0)";
    });
  }
});

//............................... Window..................................

window.addEventListener("load", () => {
  closeNav.classList.replace("fa-x", "fa-align-justify");
  leftNav.style.transform = "translateX(-250px)";
  rightNav.style.transform = "translateX(-255px)";
  const li = document.querySelectorAll("nav ul li.nav-links");
  li.forEach((ele) => {
    ele.style.opacity = "0";
    ele.style.transform = "translateY(20px)";
  });
});

getMeals();
getIngredientsList();

//============================================================================(Regex)==========================================================================================

function setValidation(ele, msgText) {
  let msg = document.getElementById(msgText);
  let value = ele.value;
  let id = ele.id;
  let regex = {
    nameInput: /^[a-z]{0,10}$/i,
    emailInput: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    telInput: /^\d{1,3}\d{9}$/,
    ageInput: /^[1-9][0-9]{1,2}$/,
    passInput: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/,
    repassInput: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/,
  };
  if (regex[id].test(value)) {
    msg.classList.add("d-none");
    return true;
  } else {
    msg.classList.remove("d-none");
    return false;
  }
}
nameInput.addEventListener("input", function () {
  setValidation(this, "msgName");
  enableBtn();
});
emailInput.addEventListener("input", function () {
  setValidation(this, "msgEmail");
  enableBtn();
});
telInput.addEventListener("input", function () {
  setValidation(this, "msgTel");
  enableBtn();
});
ageInput.addEventListener("input", function () {
  setValidation(this, "msgAge");
  enableBtn();
});
passInput.addEventListener("input", function () {
  setValidation(this, "msgpass");
  enableBtn();
});
repassInput.addEventListener("input", function () {
  setValidation(this, "msgRepass");
  enableBtn();
});

function enableBtn() {
  if (
    setValidation(nameInput, "msgName") &&
    setValidation(emailInput, "msgEmail") &&
    setValidation(telInput, "msgTel") &&
    setValidation(ageInput, "msgAge") &&
    setValidation(passInput, "msgpass") &&
    setValidation(repassInput, "msgRepass") &&
    passInput.value === repassInput.value
  ) {
    submitBtn.removeAttribute("disabled");
  } else {
    submitBtn.setAttribute("disabled", true);
  }
}
