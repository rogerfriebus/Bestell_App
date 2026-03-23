function init() {
  loadBasket();
  renderHero();
  renderRestaurantInfo();
  renderMenu();
  renderBasket();
  updateMobileCartCount();
}

function renderHero() {
  let heroSection = document.getElementById("heroSection");
  heroSection.innerHTML = getHeroTemplate();
}

function renderRestaurantInfo() {
  let restaurantInfo = document.getElementById("restaurantInfo");
  restaurantInfo.innerHTML = getRestaurantTemplate();
}

function renderMenu() {
  let menuContent = document.getElementById("menuContent");
  menuContent.innerHTML = "";

  for (let index = 0; index < menuData.length; index++) {
    let category = menuData[index];
    menuContent.innerHTML += getCategoryTemplate(category);
    renderMeals(category);
  }
}

function renderMeals(category) {
  let mealsRef = document.getElementById(`meals_${category.id}`);
  mealsRef.innerHTML = "";

  for (let index = 0; index < category.meals.length; index++) {
    mealsRef.innerHTML += getMealTemplate(category.meals[index]);
  }
}

function renderBasket() {
  renderDesktopBasket();
  renderMobileBasket();
  updateMobileCartCount();
}

function renderDesktopBasket() {
  let basketContent = document.getElementById("basketContent");

  if (basket.length === 0) {
    basketContent.innerHTML = getEmptyBasketTemplate();
    return;
  }

  basketContent.innerHTML = getFilledBasketTemplate("desktop");
  renderBasketItems("desktop");
}

function renderMobileBasket() {
  let mobileBasketContent = document.getElementById("mobileBasketContent");

  if (basket.length === 0) {
    mobileBasketContent.innerHTML = getEmptyBasketTemplate();
    return;
  }

  mobileBasketContent.innerHTML = getFilledBasketTemplate("mobile");
  renderBasketItems("mobile");
}

function renderBasketItems(type) {
  let basketItems = document.getElementById(`basketItems_${type}`);
  basketItems.innerHTML = "";

  for (let index = 0; index < basket.length; index++) {
    basketItems.innerHTML += getBasketItemTemplate(basket[index]);
  }
}

function addToBasket(mealId) {
  let meal = findMealById(mealId);
  let basketMeal = basket.find((item) => item.id === mealId);

  if (basketMeal) {
    basketMeal.amount++;
  } else {
    basket.push(createBasketItem(meal));
  }

  updateAfterBasketChange();
}

function increaseAmount(mealId) {
  let basketMeal = basket.find((item) => item.id === mealId);

  if (!basketMeal) {
    return;
  }

  basketMeal.amount++;
  updateAfterBasketChange();
}

function decreaseAmount(mealId) {
  let basketMeal = basket.find((item) => item.id === mealId);

  if (!basketMeal) {
    return;
  }

  if (basketMeal.amount === 1) {
    removeFromBasket(mealId);
    return;
  }

  basketMeal.amount--;
  updateAfterBasketChange();
}

function removeFromBasket(mealId) {
  basket = basket.filter((item) => item.id !== mealId);
  updateAfterBasketChange();
}

function updateAfterBasketChange() {
  saveBasket();
  renderMenu();
  renderBasket();
}

function createBasketItem(meal) {
  return {
    id: meal.id,
    name: meal.name,
    price: meal.price,
    amount: 1,
  };
}

function findMealById(mealId) {
  for (let index = 0; index < menuData.length; index++) {
    let meal = menuData[index].meals.find((item) => item.id === mealId);

    if (meal) {
      return meal;
    }
  }
}

function getBasketAmount(mealId) {
  let basketMeal = basket.find((item) => item.id === mealId);
  return basketMeal ? basketMeal.amount : 0;
}

function getItemTotal(item) {
  return item.price * item.amount;
}

function getSubtotal() {
  let subtotal = 0;

  for (let index = 0; index < basket.length; index++) {
    subtotal += getItemTotal(basket[index]);
  }

  return subtotal;
}

function getTotal() {
  return getSubtotal() + restaurantData.deliveryFee;
}

function getBasketCount() {
  let count = 0;

  for (let index = 0; index < basket.length; index++) {
    count += basket[index].amount;
  }

  return count;
}

function updateMobileCartCount() {
  let mobileCartCount = document.getElementById("mobileCartCount");
  let basketCount = getBasketCount();

  mobileCartCount.textContent = basketCount;

  if (basketCount === 0) {
    mobileCartCount.classList.add("dNone");
    return;
  }

  mobileCartCount.classList.remove("dNone");
}

function openMobileBasket() {
  let overlay = document.getElementById("mobileBasketOverlay");
  overlay.classList.remove("dNone");
}

function closeMobileBasket(event) {
  if (event.target.id === "mobileBasketOverlay") {
    closeMobileBasketDirect();
  }
}

function closeMobileBasketDirect() {
  let overlay = document.getElementById("mobileBasketOverlay");
  overlay.classList.add("dNone");
}

function buyNow() {
  if (basket.length === 0) {
    return;
  }

  basket = [];
  saveBasket();
  updateAfterBasketChange();
  closeMobileBasketDirect();
  showConfirmation();
}

function showConfirmation() {
  let overlay = document.getElementById("confirmationOverlay");
  overlay.classList.remove("dNone");

  clearTimeout(confirmationTimeout);
  confirmationTimeout = setTimeout(closeConfirmationDirect, 2500);
}

function closeConfirmation(event) {
  if (event.target.id === "confirmationOverlay") {
    closeConfirmationDirect();
  }
}

function closeConfirmationDirect() {
  let overlay = document.getElementById("confirmationOverlay");
  overlay.classList.add("dNone");
  clearTimeout(confirmationTimeout);
}

function stopOverlayClose(event) {
  event.stopPropagation();
}

function getBasketStorageKey() {
  return "bestell_app_basket";
}

function saveBasket() {
  localStorage.setItem(getBasketStorageKey(), JSON.stringify(basket));
}

function loadBasket() {
  let savedBasket = localStorage.getItem(getBasketStorageKey());

  if (!savedBasket) {
    basket = [];
    return;
  }

  basket = JSON.parse(savedBasket);
}

function formatPrice(price) {
  return price.toFixed(2).replace(".", ",") + "€";
}