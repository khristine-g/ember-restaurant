export interface MenuItem {
  name: string
  description: string
  price: string
  image: string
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
    description: "Begin your journey with carefully crafted Kenyan appetizers",
    items: [
      {
        name: "Beef Samosas",
        description: "Crispy pastry parcels filled with spiced minced beef, served with tamarind chutney",
        price: "KSh 650",
        image: "/images/menu/samosa.jpg",
        dietary: [],
      },
      {
        name: "Avocado & Kachumbari",
        description: "Ripe Kenyan avocado, fresh tomato-onion salsa, lemon dressing, coriander",
        price: "KSh 580",
        image: "/images/menu/avocado-starter.jpg",
        dietary: ["vegetarian", "gluten-free"],
      },
      {
        name: "Mahamri & Mbaazi",
        description: "Soft fried cardamom dough with pigeon pea coconut stew, coastal specialty",
        price: "KSh 520",
        image: "/images/menu/mandazi.jpg",
        dietary: ["vegetarian"],
      },
      {
        name: "Grilled Tilapia Bites",
        description: "Lake Victoria tilapia strips, lime marinade, coriander-chilli dip",
        price: "KSh 780",
        image: "/images/menu/tilapia.jpg",
        dietary: ["gluten-free"],
      },
    ],
  },
  {
    name: "Salads",
    description: "Fresh, locally grown greens and composed salads",
    items: [
      {
        name: "Kachumbari Salad",
        description: "Tomatoes, red onion, coriander, green chilli, fresh lime dressing",
        price: "KSh 450",
        image: "/images/menu/avocado-starter.jpg",
        dietary: ["vegetarian", "gluten-free"],
      },
      {
        name: "Githeri Salad",
        description: "Warm boiled maize and beans, tomatoes, onions, avocado, vinaigrette",
        price: "KSh 550",
        image: "/images/menu/githeri.jpg",
        dietary: ["vegetarian", "gluten-free"],
      },
      {
        name: "Coastal Papaya Salad",
        description: "Green papaya, carrots, peanuts, lime dressing, fresh chilli",
        price: "KSh 500",
        image: "/images/menu/avocado-starter.jpg",
        dietary: ["vegetarian", "gluten-free"],
      },
    ],
  },
  {
    name: "Main Courses",
    description: "Signature Kenyan dishes crafted with the finest local ingredients",
    items: [
      {
        name: "Nyama Choma",
        description: "Charcoal-roasted goat, served with kachumbari and ugali",
        price: "KSh 2,200",
        image: "/images/menu/nyama-choma.jpg",
        dietary: ["gluten-free"],
      },
      {
        name: "Whole Fried Tilapia",
        description: "Lake Victoria tilapia, crispy-fried, sukuma wiki, ugali",
        price: "KSh 1,800",
        image: "/images/menu/tilapia.jpg",
        dietary: ["gluten-free"],
      },
      {
        name: "Coastal Pilau",
        description: "Fragrant spiced rice with tender beef, whole spices, fried onions",
        price: "KSh 1,400",
        image: "/images/menu/pilau.jpg",
        dietary: ["gluten-free"],
      },
      {
        name: "Mukimo & Nyama",
        description: "Traditional mashed peas, corn and potato, served with roasted lamb",
        price: "KSh 1,600",
        image: "/images/menu/mukimo.jpg",
        dietary: ["gluten-free"],
      },
      {
        name: "Matoke Stew",
        description: "Stewed green plantains in rich tomato-onion sauce, served with rice",
        price: "KSh 1,100",
        image: "/images/menu/matoke.jpg",
        dietary: ["vegetarian", "gluten-free"],
      },
      {
        name: "Maharagwe ya Nazi",
        description: "Red kidney beans slow-cooked in coconut cream, served with chapati",
        price: "KSh 980",
        image: "/images/menu/maharagwe.jpg",
        dietary: ["vegetarian"],
      },
    ],
  },
  {
    name: "Sides",
    description: "Perfect accompaniments to your main course",
    items: [
      {
        name: "Ugali & Sukuma Wiki",
        description: "Maize meal loaf with sautéed collard greens, garlic and tomato",
        price: "KSh 380",
        image: "/images/menu/ugali-sukuma.jpg",
        dietary: ["vegetarian", "gluten-free"],
      },
      {
        name: "Githeri",
        description: "Hearty boiled maize and beans, lightly spiced with tomato",
        price: "KSh 350",
        image: "/images/menu/githeri.jpg",
        dietary: ["vegetarian", "gluten-free"],
      },
      {
        name: "Chapati",
        description: "Soft layered unleavened flatbread, made fresh daily",
        price: "KSh 120",
        image: "/images/menu/mandazi.jpg",
        dietary: ["vegetarian"],
      },
      {
        name: "Wali wa Nazi",
        description: "Coastal coconut rice, fragrant and creamy",
        price: "KSh 320",
        image: "/images/menu/pilau.jpg",
        dietary: ["vegetarian", "gluten-free"],
      },
    ],
  },
  {
    name: "Desserts",
    description: "Sweet Kenyan finales to complete your dining experience",
    items: [
      {
        name: "Kaimati",
        description: "Sweet fried dough balls, cardamom-honey syrup, coconut flakes",
        price: "KSh 650",
        image: "/images/menu/kaimati.jpg",
        dietary: ["vegetarian"],
      },
      {
        name: "Mandazi & Chai",
        description: "Spiced fried dough triangles served with a pot of masala chai",
        price: "KSh 580",
        image: "/images/menu/mandazi.jpg",
        dietary: ["vegetarian"],
      },
      {
        name: "Fresh Tropical Fruit Platter",
        description: "Seasonal mango, papaya, pineapple, passion fruit, coconut cream",
        price: "KSh 750",
        image: "/images/menu/passion-juice.jpg",
        dietary: ["vegetarian", "gluten-free"],
      },
      {
        name: "Uji wa Wimbi",
        description: "Warm finger millet porridge, lightly sweetened, served with milk",
        price: "KSh 420",
        image: "/images/menu/githeri.jpg",
        dietary: ["vegetarian", "gluten-free"],
      },
    ],
  },
  {
    name: "Drinks",
    description: "Refreshing beverages — from Kenyan classics to craft cocktails",
    items: [
      {
        name: "Masala Chai",
        description: "Kenyan tea brewed with fresh ginger, cardamom, cinnamon and whole milk",
        price: "KSh 320",
        image: "/images/menu/masala-chai.jpg",
        dietary: ["vegetarian", "gluten-free"],
      },
      {
        name: "Fresh Passion Juice",
        description: "Cold-pressed Kenyan passion fruit, light sugar syrup, chilled",
        price: "KSh 380",
        image: "/images/menu/passion-juice.jpg",
        dietary: ["vegetarian", "gluten-free"],
      },
      {
        name: "Dawa Cocktail",
        description: "Vodka, honey, fresh lime, muddled with a honey stick — a Nairobi classic",
        price: "KSh 950",
        image: "/images/menu/dawa-cocktail.jpg",
        dietary: ["gluten-free"],
      },
      {
        name: "Tusker Lager",
        description: "Kenya's iconic lager, cold-served, brewed in Nairobi since 1922",
        price: "KSh 480",
        image: "/images/menu/tusker-beer.jpg",
        dietary: ["gluten-free"],
      },
      {
        name: "Tangawizi Ginger Soda",
        description: "Fiery Kenyan ginger ale, ice, fresh lime, mint sprig",
        price: "KSh 350",
        image: "/images/menu/masala-chai.jpg",
        dietary: ["vegetarian", "gluten-free"],
      },
      {
        name: "Baobab Lemonade",
        description: "Baobab fruit powder, lemon juice, honey, still water, served chilled",
        price: "KSh 420",
        image: "/images/menu/passion-juice.jpg",
        dietary: ["vegetarian", "gluten-free"],
      },
    ],
  },
]
