function getHeroTemplate() {
  return /*html*/ `
    <div class="heroImageWrapper">
      <img class="heroImage" src="${restaurantData.heroImage}" alt="Restaurant Bild">
    </div>
  `;
}

function getRestaurantTemplate() {
  return /*html*/ `
    <div class="restaurantCard">
      <div class="restaurantLogoWrapper">
        <img class="restaurantLogo" src="${restaurantData.logo}" alt="BurgerHouse Logo">
      </div>
      <div class="restaurantHeadline">
        <h1>
          <span class="titleOrange">${restaurantData.titleOrange}</span><span class="titleDark">${restaurantData.titleDark}</span>
        </h1>
        <div class="ratingBox">★ ${restaurantData.rating} <span>${restaurantData.reviews}</span></div>
      </div>
      <p>${restaurantData.slogan}</p>
    </div>
  `;
}

function getCategoryTemplate(category) {
  return /*html*/ `
    <section id="${category.id}" class="categoryBlock">
      <div class="categoryHeader">
        <img src="${category.icon}" alt="${category.title}">
        <h2>${category.title}</h2>
      </div>
      <div id="meals_${category.id}" class="mealList"></div>
    </section>
  `;
}

function getMealTemplate(meal) {
  return /*html*/ `
    <article class="mealCard">
      <img class="mealImage" src="${meal.image}" alt="${meal.name}">
      <div class="mealInfo">
        <h3>${meal.name}</h3>
        <p>${meal.description}</p>
      </div>
      <div class="mealSide">
        <span class="mealPrice">${formatPrice(meal.price)}</span>
        ${getMealButtonTemplate(meal.id)}
      </div>
    </article>
  `;
}

function getMealButtonTemplate(mealId) {
  let amount = getBasketAmount(mealId);

  if (amount === 0) {
    return /*html*/ `
      <button class="mealButton" type="button" onclick="addToBasket('${mealId}')">
        Add to basket
      </button>
    `;
  }

  return /*html*/ `
    <button class="mealButton addedButton" type="button" onclick="addToBasket('${mealId}')">
      Added ${amount}
    </button>
  `;
}

function getEmptyBasketTemplate() {
  return /*html*/ `
    <h2 class="basketTitle">Your Basket</h2>
    <div class="basketPlaceholder">
      <p>Nothing here yet.</p>
      <p>Go ahead and choose something delicious!</p>
      <img class="emptyBasketImage" src="${restaurantData.emptyBasketImage}" alt="Leerer Warenkorb">
    </div>
  `;
}

function getFilledBasketTemplate(type) {
  return /*html*/ `
    <h2 class="basketTitle">Your Basket</h2>
    <div id="basketItems_${type}" class="basketItems"></div>
    <div class="basketSummary">
      <div class="summaryRow">
        <span>Subtotal</span>
        <span>${formatPrice(getSubtotal())}</span>
      </div>
      <div class="summaryRow">
        <span>Delivery fee</span>
        <span>${formatPrice(restaurantData.deliveryFee)}</span>
      </div>
      <div class="summaryDivider"></div>
      <div class="summaryRow totalRow">
        <span>Total</span>
        <span>${formatPrice(getTotal())}</span>
      </div>
      <button class="buyButton" type="button" onclick="buyNow()">
        Buy now (${formatPrice(getTotal())})
      </button>
    </div>
  `;
}

function getBasketItemTemplate(item) {
  return /*html*/ `
    <div class="basketItem">
      <div class="basketItemTop">
        <span class="basketItemName">${item.amount} x ${item.name}</span>
        <span class="basketItemPrice">${formatPrice(getItemTotal(item))}</span>
      </div>
      <div class="basketItemBottom">
        ${getBasketControlsTemplate(item)}
      </div>
    </div>
  `;
}

function getBasketControlsTemplate(item) {
  if (item.amount === 1) {
    return /*html*/ `
      <button class="basketAction" type="button" onclick="removeFromBasket('${item.id}')">🗑</button>
      <span class="basketAmount">1</span>
      <button class="basketAction" type="button" onclick="increaseAmount('${item.id}')">+</button>
    `;
  }

  return /*html*/ `
    <button class="basketAction" type="button" onclick="decreaseAmount('${item.id}')">-</button>
    <span class="basketAmount">${item.amount}</span>
    <button class="basketAction" type="button" onclick="increaseAmount('${item.id}')">+</button>
  `;
}