const restaurantData = {
  titleOrange: "Burger",
  titleDark: "House",
  slogan: "The best of Burgers, Pizza, and Greens, all in one great place.",
  rating: "4,1",
  reviews: "(317)",
  heroImage: "./assets/ui/hero.png",
  logo: "./assets/ui/logo-burgerhouse.png",
  emptyBasketImage: "./assets/ui/basket.png",
  deliveryFee: 4.99,
};

const menuData = [
  {
    id: "burger",
    title: "Burger & Sandwiches",
    icon: "./assets/ui/burger.png",
    meals: [
      {
        id: "burger_1",
        name: "Veggie mushroom black burger",
        description: "Mixed green salad, Tomatoes, Edamame, Mushrooms",
        price: 16.9,
        image: "./assets/meals/burger-1.png",
      },
      {
        id: "burger_2",
        name: "All meat burger",
        description:
          "Beef, Bacon, Dill pickles, Smoked cheese, Ketchup, BBQ sauce",
        price: 15.9,
        image: "./assets/meals/burger-2.png",
      },
      {
        id: "burger_3",
        name: "Beef red burger",
        description: "Beef, Cheese, Tomatoes, Lettuce, Onion",
        price: 14.9,
        image: "./assets/meals/burger-3.png",
      },
      {
        id: "burger_4",
        name: "Big chicken burger",
        description: "Chicken, Cheese, Tomatoes, Lettuce, Onion, Bell pepper",
        price: 15.9,
        image: "./assets/meals/burger-4.png",
      },
    ],
  },
  {
    id: "pizza",
    title: "Pizza (30cm)",
    icon: "./assets/ui/pizza.png",
    meals: [
      {
        id: "pizza_1",
        name: "Pizza Margherita",
        description: "Tomato sauce, Mozzarella",
        price: 11.9,
        image: "./assets/meals/pizza-1.png",
      },
      {
        id: "pizza_2",
        name: "Pizza Chorizo",
        description: "Tomato slices, Mozzarella, Chorizo",
        price: 13.9,
        image: "./assets/meals/pizza-2.png",
      },
      {
        id: "pizza_3",
        name: "Funghi",
        description: "Red onion, Olives, Button Mushrooms, Mozzarella",
        price: 12.9,
        image: "./assets/meals/pizza-3.png",
      },
      {
        id: "pizza_4",
        name: "Quattro Formaggi with Chicken",
        description:
          "Chicken, Mozzarella, Gorgonzola, Fontina, Parmigiano Reggiano",
        price: 15.9,
        image: "./assets/meals/pizza-4.png",
      },
    ],
  },
  {
    id: "salad",
    title: "Salad",
    icon: "./assets/ui/salad.png",
    meals: [
      {
        id: "salad_1",
        name: "Warm beef arugula salad",
        description:
          "Beef, Arugula, Field salad, Greek feta, Cherry tomatoes",
        price: 16.9,
        image: "./assets/meals/salad-1.png",
      },
      {
        id: "salad_2",
        name: "Mini green Salad",
        description: "Green salad, Cucumber, Carrots, Parsley, Radishes",
        price: 7.9,
        image: "./assets/meals/salad-2.png",
      },
      {
        id: "salad_3",
        name: "Green Salad with sea food",
        description:
          "Mixed greens, Mussels, Squid rings, Shrimp, Dijon dressing",
        price: 16.9,
        image: "./assets/meals/salad-3.png",
      },
      {
        id: "salad_4",
        name: "Vegan green salad with tofu",
        description:
          "Green salad, Cherry tomatoes, Cucumber, Baby spinach, Tofu",
        price: 14.9,
        image: "./assets/meals/salad-4.png",
      },
    ],
  },
];

let basket = [];
let confirmationTimeout;