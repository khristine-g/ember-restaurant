export interface MenuItem {
  name: string
  description: string
  price: string
  dietary?: string[]
}

export interface MenuCategory {
  name: string
  description?: string
  items: MenuItem[]
}

export const menuCategories: MenuCategory[] = [
  {
    name: "Starters",
    description: "Begin your journey with carefully crafted appetizers",
    items: [
      {
        name: "Burrata Caprese",
        description: "Creamy burrata, heirloom tomatoes, basil pesto, aged balsamic",
        price: "$18",
        dietary: ["vegetarian", "gluten-free"],
      },
      {
        name: "Seared Scallops",
        description: "Day-boat scallops, cauliflower puree, crispy capers, brown butter",
        price: "$24",
        dietary: ["gluten-free"],
      },
      {
        name: "Duck Liver Pâté",
        description: "House-made pâté, cornichons, Dijon mustard, grilled sourdough",
        price: "$19",
      },
      {
        name: "Tuna Tartare",
        description: "Yellowfin tuna, avocado, sesame, wonton crisps, ponzu",
        price: "$22",
      },
      {
        name: "Wild Mushroom Soup",
        description: "Porcini, chanterelle, crème fraîche, truffle oil",
        price: "$14",
        dietary: ["vegetarian", "gluten-free"],
      },
    ],
  },
  {
    name: "Salads",
    description: "Fresh, seasonal greens and composed salads",
    items: [
      {
        name: "The Ember Salad",
        description: "Mixed greens, roasted beets, goat cheese, candied walnuts, citrus vinaigrette",
        price: "$16",
        dietary: ["vegetarian", "gluten-free"],
      },
      {
        name: "Caesar",
        description: "Romaine hearts, white anchovies, parmesan crisp, classic dressing",
        price: "$14",
      },
      {
        name: "Endive & Apple",
        description: "Belgian endive, Granny Smith, blue cheese, maple-walnut dressing",
        price: "$15",
        dietary: ["vegetarian", "gluten-free"],
      },
    ],
  },
  {
    name: "Main Courses",
    description: "Signature dishes crafted with the finest ingredients",
    items: [
      {
        name: "Seared Wagyu Tenderloin",
        description: "8oz prime wagyu, truffle jus, pomme puree, seasonal vegetables",
        price: "$68",
        dietary: ["gluten-free"],
      },
      {
        name: "Pan-Roasted Halibut",
        description: "Wild halibut, saffron beurre blanc, heirloom tomatoes, capers",
        price: "$52",
        dietary: ["gluten-free"],
      },
      {
        name: "Herb-Crusted Lamb Rack",
        description: "Colorado lamb, mint chimichurri, roasted fingerlings, baby carrots",
        price: "$58",
        dietary: ["gluten-free"],
      },
      {
        name: "Roasted Duck Breast",
        description: "Muscovy duck, cherry gastrique, wild rice, braised greens",
        price: "$48",
        dietary: ["gluten-free"],
      },
      {
        name: "Wild Mushroom Risotto",
        description: "Porcini, chanterelle, aged parmesan, white truffle oil, microgreens",
        price: "$34",
        dietary: ["vegetarian", "gluten-free"],
      },
      {
        name: "Grilled Branzino",
        description: "Mediterranean sea bass, olive tapenade, roasted fennel, lemon",
        price: "$46",
        dietary: ["gluten-free"],
      },
    ],
  },
  {
    name: "Sides",
    description: "Perfect accompaniments to your main course",
    items: [
      {
        name: "Truffle Fries",
        description: "Hand-cut fries, parmesan, truffle oil, fresh herbs",
        price: "$12",
        dietary: ["vegetarian"],
      },
      {
        name: "Grilled Asparagus",
        description: "Charred asparagus, hollandaise, shaved parmesan",
        price: "$11",
        dietary: ["vegetarian", "gluten-free"],
      },
      {
        name: "Creamed Spinach",
        description: "Baby spinach, nutmeg cream, crispy shallots",
        price: "$10",
        dietary: ["vegetarian", "gluten-free"],
      },
      {
        name: "Roasted Brussels Sprouts",
        description: "Caramelized sprouts, pancetta, balsamic reduction",
        price: "$11",
        dietary: ["gluten-free"],
      },
    ],
  },
  {
    name: "Desserts",
    description: "Sweet finales to complete your dining experience",
    items: [
      {
        name: "Chocolate Fondant",
        description: "Warm chocolate cake, vanilla gelato, raspberry coulis",
        price: "$14",
        dietary: ["vegetarian"],
      },
      {
        name: "Crème Brûlée",
        description: "Classic vanilla custard, caramelized sugar, fresh berries",
        price: "$12",
        dietary: ["vegetarian", "gluten-free"],
      },
      {
        name: "Seasonal Fruit Tart",
        description: "Pastry cream, seasonal fruits, apricot glaze",
        price: "$13",
        dietary: ["vegetarian"],
      },
      {
        name: "Cheese Selection",
        description: "Artisanal cheeses, honeycomb, fruit compote, crackers",
        price: "$18",
        dietary: ["vegetarian"],
      },
      {
        name: "Affogato",
        description: "Vanilla gelato, hot espresso, amaretti biscotti",
        price: "$10",
        dietary: ["vegetarian"],
      },
    ],
  },
]
