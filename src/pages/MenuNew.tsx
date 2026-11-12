import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect, useMemo, useState } from "react";
import ada from "../assets/ada2.webp";
import appam from "../assets/appam.webp";
import cp from "../assets/cp.webp";
import cutlet from "../assets/cutlet.webp";
import elaada from "../assets/elaada.webp";
import ep from "../assets/ep.webp";
import unda from "../assets/unda.webp";
import unniappam from "../assets/unniappam.webp";
import type { MenuItem } from "../data/dummyData";
import { CONTACT_LINKS } from "../data/dummyData";

type MenuView = "regular" | "snacks" | "catering" | "premium" | "combo";

type MenuPageProps = {
  activeView: MenuView;
  selectedSection?: string;
};

type MenuSectionData = {
  id: string;
  title: string;
  description: string;
  items: MenuItem[];
  featuredImage?: string;
  showcase?: boolean;
};

export const regularSections: MenuSectionData[] = [
  {
    id: "welcome-drinks",
    title: "Welcome Drinks",
    description:
      "Refreshing traditional beverages to begin your premium dining experience.",
    items: [
      {
        id: 101,
        title: "Tender Coconut Water",
        description: "Pure coconut water served chilled with a slice of lime.",
        price: "$7",
        image:
          "https://www.cocobae.in/wp-content/uploads/2023/05/Tender-Coconut-Water.jpg",
        tags: ["Refreshing"],
      },
      {
        id: 102,
        title: "Cardamom Lemonade",
        description:
          "Bright citrus with warm cardamom and a touch of house spice syrup.",
        price: "$6",
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8kFectO6B8kjq1621x4zAo-ihSYLu06eDoA&s",
        tags: ["Light"],
      },
      {
        id: 103,
        title: "Spiced Buttermilk",
        description:
          "Cooling yogurt drink tempered with roasted cumin and curry leaf.",
        price: "$6",
        image:
          "https://i.ytimg.com/vi/NtWhwCnTwP4/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDbkAKl8ObSNZmFdlwEjT4FXIyX7g",
        tags: ["Traditional"],
      },
    ],
  },
  {
    id: "soups",
    title: "Soups",
    description:
      "Warm, comfort soups balanced with subtle Indian spices and fresh herbs.",
    items: [
      {
        id: 104,
        title: "Tomato Rasam",
        description:
          "A tangy tomato broth with curry leaves, mustard, and a fragrant tempering.",
        price: "$8",
        image:
          "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80",
        tags: ["Tangy"],
      },
      {
        id: 105,
        title: "Chicken Shorba",
        description:
          "Silky chicken broth with warming spices, finished with fresh coriander.",
        price: "$10",
        image:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
        tags: ["Aromatic"],
      },
    ],
  },
  {
    id: "appetizers",
    title: "Appetizers",
    description:
      "Crisp, aromatic starters designed for easy sharing and immediate taste appeal.",
    items: [
      {
        id: 106,
        title: "Malabar Parippu Vada",
        description:
          "Golden lentil fritters with curry leaf, ginger, and green chili.",
        price: "$9",
        image:
          "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=900&q=80",
        tags: ["Crispy", "Vegan"],
      },
      {
        id: 107,
        title: "Chicken 65",
        description:
          "Spicy fried chicken coated in curry leaf and garlic, served with lemon.",
        price: "$12",
        image:
          "https://images.unsplash.com/photo-1605475390505-55eb5041f64d?auto=format&fit=crop&w=900&q=80",
        tags: ["Popular"],
      },
      {
        id: 108,
        title: "Uzhunnu Vada",
        description:
          "South Indian lentil doughnuts, crispy outside and soft inside.",
        price: "$8",
        image:
          "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80",
        tags: ["Classic"],
      },
    ],
  },
  {
    id: "curries",
    title: "Curries",
    description:
      "Deeply infused curries with layered spices and rich coconut finishes.",
    items: [
      {
        id: 109,
        title: "Malabar Pepper Chicken",
        description:
          "Tender chicken simmered in cracked black pepper and coconut.",
        price: "$18",
        image:
          "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=900&q=80",
        tags: ["Spicy"],
      },
      {
        id: 110,
        title: "Alleppey Fish Curry",
        description:
          "Tangy coastal fish curry finished with tamarind and coconut.",
        price: "$22",
        image:
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
        tags: ["Seafood"],
      },
      {
        id: 111,
        title: "Vegetable Stew",
        description:
          "Creamy coconut stew with vegetables, potatoes, and mild spices.",
        price: "$16",
        image:
          "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80",
        tags: ["Vegetarian"],
      },
    ],
  },
  {
    id: "seafood",
    title: "Seafood",
    description:
      "Fresh coastal specialties created with Kerala-style roasting and coconut.",
    items: [
      {
        id: 112,
        title: "Karimeen Pollichathu",
        description:
          "Pearl spot wrapped in banana leaf, roasted with house masala.",
        price: "$24",
        image:
          "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=900&q=80",
        tags: ["Signature"],
      },
      {
        id: 113,
        title: "Prawn Coconut Roast",
        description:
          "Plump prawns tossed in roasted coconut and curry leaf flavors.",
        price: "$26",
        image:
          "https://images.unsplash.com/photo-1514516870926-fe7a9d6d2c7c?auto=format&fit=crop&w=900&q=80",
        tags: ["Luxe"],
      },
    ],
  },
  {
    id: "rice",
    title: "Rice",
    description:
      "Aromatic rice dishes designed to complement every main and curry.",
    items: [
      {
        id: 114,
        title: "Thalassery Chicken Biriyani",
        description:
          "Aromatic dum biriyani layered with chicken, nuts, and fried onions.",
        price: "$22",
        image:
          "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80",
        tags: ["Aromatic"],
      },
      {
        id: 115,
        title: "Ghee Rice",
        description:
          "Fragrant rice finished with clarified butter, nuts, and spices.",
        price: "$12",
        image:
          "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=900&q=80",
        tags: ["Classic"],
      },
    ],
  },
  {
    id: "breads",
    title: "Breads",
    description:
      "Handmade breads that pair beautifully with every curry and stew.",
    items: [
      {
        id: 116,
        title: "Malabar Parotta",
        description: "Flaky, layered flatbread served hot from the griddle.",
        price: "$6",
        image:
          "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=900&q=80",
        tags: ["Flaky"],
      },
      {
        id: 117,
        title: "Lacy Appam",
        description: "Soft-centered rice crepe with crisp, lacy edges.",
        price: "$8",
        image:
          "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80",
        tags: ["Light"],
      },
    ],
  },
  {
    id: "biryanis",
    title: "Biryanis",
    description:
      "Royal dum-cooked biryanis layered with saffron, ghee, and fragrant spices.",
    items: [
      {
        id: 118,
        title: "Vegetable Dum Biriyani",
        description:
          "Saffron rice layered with seasonal vegetables and toasted spices.",
        price: "$18",
        image:
          "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80",
        tags: ["Vegetarian"],
      },
      {
        id: 119,
        title: "Seafood Malabar Biriyani",
        description:
          "Mixed seafood cooked with coastal spice and layered rice.",
        price: "$26",
        image:
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
        tags: ["Festive"],
      },
    ],
  },
  {
    id: "mandi",
    title: "Mandi",
    description:
      "Smoky mandi rice with premium slow-roasted meats and rich aromatics.",
    items: [
      {
        id: 120,
        title: "Chicken Mandi",
        description: "Tender chicken paired with saffron scented mandi rice.",
        price: "$24",
        image:
          "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80",
        tags: ["Smoky"],
      },
      {
        id: 121,
        title: "Lamb Mandi",
        description:
          "Slow-roasted lamb with fragrant mandi rice and toasted nuts.",
        price: "$28",
        image:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
        tags: ["Rich"],
      },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    description:
      "Traditional desserts made with premium ingredients and gentle sweetness.",
    items: [
      {
        id: 122,
        title: "Ada Pradhaman",
        description:
          "Slow-cooked jaggery and coconut pudding with roasted nuts.",
        price: "$9",
        image:
          "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=900&q=80",
        tags: ["Comfort"],
      },
      {
        id: 123,
        title: "Palada Payasam",
        description: "Silky rice pudding with milk, sugar, and cardamom.",
        price: "$9",
        image:
          "https://images.unsplash.com/photo-1592738405812-e40e7985b923?auto=format&fit=crop&w=900&q=80",
        tags: ["Classic"],
      },
    ],
  },
  {
    id: "drinks",
    title: "Drinks",
    description: "Simple, refreshing beverages perfect for every meal.",
    items: [
      {
        id: 124,
        title: "Masala Chai",
        description: "Warm tea infused with cardamom, cloves, and ginger.",
        price: "$5",
        image:
          "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
        tags: ["Cozy"],
      },
      {
        id: 125,
        title: "Fresh Mango Lassi",
        description: "Creamy mango yogurt drink with a hint of cardamom.",
        price: "$7",
        image:
          "https://images.unsplash.com/photo-1604908177522-032f319bdef0?auto=format&fit=crop&w=900&q=80",
        tags: ["Sweet"],
      },
    ],
  },
  {
    id: "hot-beverages",
    title: "Hot Beverages",
    description: "Freshly prepared tea and coffee served warm.",
    items: [
      {
        id: 134,
        title: "Tea",
        description: "A freshly brewed cup of traditional tea.",
        image:
          "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=80",
        tags: ["Hot"],
      },
      {
        id: 135,
        title: "Coffee",
        description: "A freshly brewed cup of aromatic coffee.",
        image:
          "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
        tags: ["Hot"],
      },
    ],
  },
  {
    id: "chinese",
    title: "Chinese",
    description:
      "Indian-Chinese favourites prepared with approachable flavors.",
    items: [
      {
        id: 126,
        title: "Chilli Chicken",
        description: "Crispy chicken tossed in soy, chili, and ginger sauce.",
        price: "$18",
        image:
          "https://images.unsplash.com/photo-1608752937580-6119b482f0b0?auto=format&fit=crop&w=900&q=80",
        tags: ["Spicy"],
      },
      {
        id: 127,
        title: "Vegetable Manchurian",
        description:
          "Golden vegetable dumplings in a savory sweet chili glaze.",
        price: "$16",
        image:
          "https://images.unsplash.com/photo-1604908177771-817a9af9474b?auto=format&fit=crop&w=900&q=80",
        tags: ["Popular"],
      },
    ],
  },
  {
    id: "chaat",
    title: "Chaat",
    description:
      "Bright, tangy street-style snacks for an approachable appetizer.",
    items: [
      {
        id: 128,
        title: "Pazham Pori",
        description: "Sweet banana fritters with a crisp golden crust.",
        price: "$7",
        image:
          "https://images.unsplash.com/photo-1540403224089-6c7b344f9040?auto=format&fit=crop&w=900&q=80",
        tags: ["Sweet"],
      },
      {
        id: 129,
        title: "Uzhunnu Vada",
        description: "Crispy lentil rings served with chutney and sambar.",
        price: "$8",
        image:
          "https://images.unsplash.com/photo-1600181951320-dcd6ec8cf03f?auto=format&fit=crop&w=900&q=80",
        tags: ["Classic"],
      },
    ],
  },
  {
    id: "tandoori-kebab",
    title: "Tandoori & Kebab",
    description: "Grilled kebabs and tandoori classics with smoky depth.",
    items: [
      {
        id: 130,
        title: "Chicken Cutlet",
        description: "Spiced chicken patties crisped until golden.",
        price: "$11",
        image:
          "https://images.unsplash.com/photo-1598514982833-5087d30c78c5?auto=format&fit=crop&w=900&q=80",
        tags: ["Crispy"],
      },
      {
        id: 131,
        title: "Beef Fry",
        description: "Charred beef pieces tossed in pepper and curry leaf.",
        price: "$20",
        image:
          "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=900&q=80",
        tags: ["Bold"],
      },
    ],
  },
  {
    id: "weekend-special",
    title: "Weekend Special",
    description:
      "Chef-selected premium items reserved for leisurely celebrations.",
    items: [
      {
        id: 132,
        title: "Karimeen Pollichathu Set",
        description:
          "Premium fish roast served with lemon rice and special chutney.",
        price: "$32",
        image:
          "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=900&q=80",
        tags: ["Premium"],
      },
      {
        id: 133,
        title: "Royal Sadhya Plate",
        description:
          "A plated vegetable feast with avial, sambar, and payasam.",
        price: "$28",
        image:
          "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=900&q=80",
        tags: ["Festive"],
      },
    ],
  },
];

export const snacksItems: MenuItem[] = [
  {
    id: 201,
    title: "Pazham Pori",
    description: "Ripe banana fritters coated in a crisp golden batter.",
    price: "$1.00",
    image:
      "https://t4.ftcdn.net/jpg/03/58/52/69/360_F_358526911_C9N0C5zcKjnImXmWHm9ZmulkFnVvVvuY.jpg",
    tags: ["Sweet"],
  },
  {
    id: 202,
    title: "Parippu Vada",
    description: "Crispy lentil fritters seasoned with traditional spices.",
    price: "$1.25",
    image:
      "https://www.shutterstock.com/image-photo/dal-vada-parippu-fritters-made-600nw-2552527889.jpg",
    tags: ["Classic"],
  },
  {
    id: 203,
    title: "Uzhunnu Vada",
    description: "Golden, savory lentil fritters with a soft center.",
    price: "$1.00",
    image:
      "https://images.unsplash.com/photo-1600181951320-dcd6ec8cf03f?auto=format&fit=crop&w=900&q=80",
    tags: ["Classic"],
  },
  {
    id: 204,
    title: "Kumbilappam",
    description: "A traditional sweet rice cake steamed in fragrant leaves.",
    price: "$2.50",
    image: ada,
    tags: ["Traditional"],
  },
  {
    id: 205,
    title: "Neyyappam",
    description: "A Kerala-style sweet rice and jaggery fritter.",
    price: "$1.50",
    image: unda,
    tags: ["Sweet"],
  },
  {
    id: 206,
    title: "Bonda",
    description: "Crisp, golden snack bites with a warmly spiced filling.",
    price: "$1.50",
    image:
      "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=900&q=80",
    tags: ["Savory"],
  },
  {
    id: 207,
    title: "Unnakka",
    description: "A Kerala-style stuffed, golden-fried snack.",
    price: "$1.50",
    image: cutlet,
    tags: ["Savory"],
  },
  {
    id: 208,
    title: "Unniyappam",
    description: "Sweet rice fritters made with jaggery and ripe banana.",
    price: "$0.75",
    image: unniappam,
    tags: ["Sweet"],
  },
  {
    id: 209,
    title: "Banana Roast",
    description: "Ripe banana roasted until tender and caramelized.",
    price: "$2.50",
    image:
      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=900&q=80",
    tags: ["Sweet"],
  },
  {
    id: 210,
    title: "Kozhukatta",
    description: "Soft rice dumplings traditionally filled with coconut.",
    price: "$1.50",
    image: unniappam,
    tags: ["Traditional"],
  },
  {
    id: 211,
    title: "Elayada",
    description:
      "Rice parcels with a sweet coconut filling, steamed in leaves.",
    price: "$2.50",
    image: elaada,
    tags: ["Sweet"],
  },
  {
    id: 212,
    title: "Sukhiyan",
    description: "Sweet mung-bean and jaggery filling wrapped and fried.",
    price: "$1.50",
    image:
      "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=900&q=80",
    tags: ["Sweet"],
  },
  {
    id: 213,
    title: "Vattayappam",
    description: "A soft, lightly sweet steamed rice cake.",
    price: "$3.99",
    image: appam,
    tags: ["Traditional"],
  },
  {
    id: 214,
    title: "Beef Cutlet",
    description: "Crisp cutlets filled with seasoned beef and potato.",
    price: "$2.00",
    image: cutlet,
    tags: ["Savory"],
  },
  {
    id: 215,
    title: "Fish Cutlet",
    description: "Golden cutlets filled with spiced fish and potato.",
    price: "$2.00",
    image: cutlet,
    tags: ["Seafood"],
  },
  {
    id: 216,
    title: "Veg. Cutlet",
    description: "Crisp vegetable and potato cutlets with house spices.",
    price: "$2.00",
    image: cutlet,
    tags: ["Vegetarian"],
  },
  {
    id: 217,
    title: "Beef Samosa",
    description: "Flaky pastry filled with savory spiced beef.",
    price: "$2.00",
    image:
      "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=900&q=80",
    tags: ["Savory"],
  },
  {
    id: 218,
    title: "Chicken Samosa",
    description: "Crisp pastry filled with warmly spiced chicken.",
    price: "$2.00",
    image:
      "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=900&q=80",
    tags: ["Savory"],
  },
  {
    id: 219,
    title: "Veg. Samosa",
    description: "Golden pastry filled with a savory vegetable mixture.",
    price: "$1.50",
    image:
      "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=900&q=80",
    tags: ["Vegetarian"],
  },
  {
    id: 220,
    title: "Egg Puffs",
    description: "Flaky puff pastry filled with egg and savory masala.",
    price: "$2.00",
    image: ep,
    tags: ["Savory"],
  },
  {
    id: 221,
    title: "Beef Puffs",
    description: "Golden puff pastry filled with seasoned beef.",
    price: "$2.00",
    image: cp,
    tags: ["Savory"],
  },
];

export const cateringSections = [
  {
    id: "catering-welcome-drinks",
    title: "Welcome Drinks",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpEG1mQTMqDCurO7mX4ZmiRag8RbsVUkegUA&s",
    items: [
      { id: 301, title: "Cardamom Lemonade" },
      { id: 302, title: "Tender Coconut Water" },
      { id: 303, title: "Spiced Buttermilk" },
    ],
  },
  {
    id: "catering-appetizers",
    title: "Appetizers",
    image:
      "https://t3.ftcdn.net/jpg/02/89/02/48/360_F_289024892_utIL40wIfloRieYmwDR8Ta5aLoaqL6v6.jpg",
    items: [
      { id: 304, title: "Parippu Vada Platter" },
      { id: 305, title: "Kerala Fish Cutlets" },
      { id: 306, title: "Chicken Cutlets" },
      { id: 307, title: "Banana Chips & Spiced Peanuts" },
    ],
  },
  {
    id: "catering-curries",
    title: "Curries",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    items: [
      { id: 308, title: "Malabar Fish Curry" },
      { id: 309, title: "Nadan Beef Ularthiyathu" },
      { id: 310, title: "Chicken Stew" },
    ],
  },
  {
    id: "catering-desserts",
    title: "Desserts",
    image:
      "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=1200&q=80",
    items: [
      { id: 311, title: "Ada Pradhaman" },
      { id: 312, title: "Palada Payasam" },
      { id: 313, title: "Banana Halwa" },
    ],
  },
];

const premiumPackages = [
  {
    id: 401,
    title: "Wedding Feast",
    description:
      "A luxury wedding menu with ceremonial service and premium dishes.",
    image:
      "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=1200&q=80",
    popularDishes: [
      "Royal Banana Leaf Sadhya",
      "Karimeen Pollichathu",
      "Ada Pradhaman",
    ],
  },
  {
    id: 402,
    title: "Corporate Event Package",
    description:
      "Clean, premium banquet dining suited for meetings and client receptions.",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
    popularDishes: ["Malabar Pepper Chicken", "Ghee Rice", "Vegetable Stew"],
  },
  {
    id: 403,
    title: "Grand Kerala Sadya",
    description:
      "A traditional multi-course vegetarian feast served with premium presentation.",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
    popularDishes: ["Avial", "Sambar", "Payasam Trio"],
  },
  {
    id: 404,
    title: "Executive Dining Package",
    description:
      "Refined plated service with upscale dish selections and smooth execution.",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
    popularDishes: [
      "Chicken Stew",
      "Thalassery Chicken Biriyani",
      "Spiced Buttermilk",
    ],
  },
  {
    id: 405,
    title: "VIP Celebration Package",
    description:
      "Exclusive catering for VIP gatherings with premium décor and menu curation.",
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
    popularDishes: ["Prawn Coconut Roast", "Royal Sadhya Plate", "Masala Chai"],
  },
];

export const Menu: React.FC<MenuPageProps> = ({
  activeView,
  selectedSection,
}) => {
  const [activeTab, setActiveTab] = useState<MenuView>(activeView);
  const [activeCategory, setActiveCategory] = useState(regularSections[0].id);
  const [expandedSections, setExpandedSections] = useState<
    Record<string, boolean>
  >({});

  const toggleSection = (sectionId: string) => {
    setExpandedSections((current) => ({
      ...current,
      [sectionId]: !current[sectionId],
    }));
  };

  const sectionData = useMemo(() => regularSections, []);

  useEffect(() => {
    setActiveTab(activeView);
  }, [activeView]);

  useEffect(() => {
    if (selectedSection && activeView === "regular") {
      const target = document.getElementById(selectedSection);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [selectedSection, activeView]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length) {
          setActiveCategory(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.25, 0.5] },
    );

    sectionData.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sectionData]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (!element) return;
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const getHeroContent = (view: MenuView) => {
    switch (view) {
      case "snacks":
        return {
          title: "Snacks",
          subtitle:
            "Crispy, savory bites and sweet treats perfect for any moment.",
          image: "https://images.indianexpress.com/2023/11/diwali-snacks.jpg",
        };
      case "catering":
        return {
          title: "Catering Packages",
          subtitle:
            "Premium catering solutions for your special events and celebrations.",
          image:
            "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1400&q=80",
        };
      case "premium":
        return {
          title: "Premium Catering",
          subtitle:
            "Luxury dining experiences crafted for weddings and VIP events.",
          image:
            "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1400&q=80",
        };
      default:
        return {
          title: "Menu",
          subtitle:
            "Explore our complete collection of traditional South Indian dishes.",
          image:
            "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1400&q=80",
        };
    }
  };

  const heroContent = getHeroContent(activeView);

  return (
    <div className="bg-[#F8F5F0] min-h-screen pb-16 pt-[100px]">
      {/* Hero Banner */}
      <div className="relative z-0 h-64 sm:h-80 lg:h-96 mb-12">
        <img
          src={heroContent.image}
          alt={heroContent.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute inset-0 flex items-end justify-start p-6 sm:p-8 lg:p-12">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-1 h-16 bg-[#FF8739]" />
              <h1 className="text-white text-5xl sm:text-6xl lg:text-7xl font-serif font-semibold leading-tight">
                {heroContent.title}
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-[95%] max-w-[1400px]">
        {/* Category Navigation - Horizontal (Only for Regular Menu) */}
        {activeView === "regular" && (
          <div className="mb-12">
            <div className="flex flex-wrap justify-center gap-3 md:gap-5">
              {sectionData.map((section) => {
                const selected = activeCategory === section.id;

                return (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`px-5 md:px-8 py-3 rounded-md text-sm md:text-base font-medium shadow-md transition-all duration-300 ${
                      selected
                        ? "bg-[#E86B00] text-white"
                        : "bg-[#E86B00] text-white hover:bg-[#d85f00]"
                    }`}
                  >
                    {section.title}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="space-y-10">
          <AnimatePresence mode="wait">
            {activeTab === "regular" && (
              <motion.div
                key="regular"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
              >
                <div className="space-y-16">
                  {sectionData.map((section) => (
                    <section
                      key={section.id}
                      id={section.id}
                      className="space-y-6 scroll-mt-24"
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                          <p className="text-xs uppercase tracking-[0.28em] text-[#6B6B6B] font-semibold">
                            Category
                          </p>
                          <h2
                            className="mt-3 text-3xl font-semibold text-palm-dark"
                            style={{
                              fontFamily: "Cormorant Garamond, serif",
                            }}
                          >
                            {section.title}
                          </h2>
                          <p className="mt-3 max-w-2xl text-sm leading-7 text-palm-dark/70">
                            {section.description}
                          </p>
                        </div>
                        {section.id === "welcome-drinks" && (
                          <span className="inline-flex rounded-lg bg-[#FFF4DF] px-4 py-2 text-sm uppercase tracking-[0.2em] text-[#6B6B6B] border border-[#E7D2A6]">
                            Start with a refreshing first course
                          </span>
                        )}
                      </div>

                      <div className="grid gap-6 xl:grid-cols-2">
                        {section.items
                          .slice(
                            0,
                            expandedSections[section.id] ? undefined : 8,
                          )
                          .map((item) => (
                            <motion.article
                              key={item.id}
                              whileHover={{ y: -6 }}
                              className="group overflow-hidden rounded-[28px] border border-[rgba(200,154,61,0.18)] bg-white shadow-[0_20px_45px_rgba(15,23,42,0.06)] transition-all duration-300"
                            >
                              <div className="relative overflow-hidden">
                                <img
                                  src={item.image}
                                  alt={item.title}
                                  className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 pt-5">
                                  <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] uppercase tracking-[0.26em] text-[#6B6B6B]">
                                    {item.tags?.[0] || "Chef Pick"}
                                  </span>
                                  <span className="rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-palm-dark">
                                    {item.price || "Please enquire"}
                                  </span>
                                </div>
                              </div>
                              <div className="p-6">
                                <h3
                                  className="text-2xl font-semibold text-palm-dark"
                                  style={{
                                    fontFamily: "Cormorant Garamond, serif",
                                  }}
                                >
                                  {item.title}
                                </h3>
                                <p className="mt-3 text-sm leading-7 text-palm-dark/70">
                                  {item.description}
                                </p>
                                <div className="mt-4 flex flex-wrap gap-2">
                                  {item.tags?.map((tag) => (
                                    <span
                                      key={tag}
                                      className="rounded-full border border-[#E6D5B2] bg-[#FFF8E8] px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-[#6B6B6B]"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </motion.article>
                          ))}
                      </div>
                      {section.items.length > 8 && (
                        <div className="flex justify-center">
                          <button
                            type="button"
                            onClick={() => toggleSection(section.id)}
                            className="px-8 py-3.5 bg-palm-orange text-white text-sm font-semibold uppercase tracking-wider rounded-full shadow-lg hover:bg-orange-600 hover:-translate-y-[1px] transition-all duration-200"
                          >
                            {expandedSections[section.id]
                              ? "View Less"
                              : "View More"}
                          </button>
                        </div>
                      )}
                    </section>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === "snacks" && (
              <motion.div
                key="snacks"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="space-y-10"
              >
                <section className="grid gap-6 lg:grid-cols-[0.45fr_0.55fr] items-center rounded-[32px] bg-white p-6 shadow-[0_20px_45px_rgba(15,23,42,0.06)]">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-[#6B6B6B] font-semibold">
                      Snacks
                    </p>
                    <h2
                      className="mt-3 text-4xl font-semibold text-palm-dark"
                      style={{ fontFamily: "Cormorant Garamond, serif" }}
                    >
                      Snack Classics For Every Occasion
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-palm-dark/70">
                      Image-led snack browsing gives our guests a clear view of
                      what is easy to share and enjoy between meals.
                    </p>
                  </div>
                  <div className="overflow-hidden rounded-[28px] border border-[rgba(200,154,61,0.18)]">
                    <img
                      src="https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=1400&q=80"
                      alt="Snack selection"
                      className="h-80 w-full object-cover"
                    />
                  </div>
                </section>

                <div className="grid gap-6 md:grid-cols-2">
                  {snacksItems
                    .slice(0, expandedSections.snacks ? undefined : 8)
                    .map((item) => (
                      <motion.article
                        key={item.id}
                        whileHover={{ y: -6 }}
                        className="overflow-hidden rounded-[28px] border border-[rgba(200,154,61,0.18)] bg-white shadow-[0_18px_45px_rgba(15,23,42,0.06)] transition-transform duration-300"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-80 sm:h-96 lg:h-[28rem] w-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                        <div className="p-6">
                          <div className="flex items-center justify-between gap-4">
                            <h3
                              className="text-2xl font-semibold text-palm-dark"
                              style={{
                                fontFamily: "Cormorant Garamond, serif",
                              }}
                            >
                              {item.title}
                            </h3>
                            <span className="text-lg font-semibold text-palm-dark">
                              {item.price}
                            </span>
                          </div>
                          <p className="mt-3 text-sm leading-7 text-palm-dark/70">
                            {item.description}
                          </p>
                        </div>
                      </motion.article>
                    ))}
                </div>
                {snacksItems.length > 8 && (
                  <div className="flex justify-center">
                    <button
                      type="button"
                      onClick={() => toggleSection("snacks")}
                      className="px-8 py-3.5 bg-palm-orange text-white text-sm font-semibold uppercase tracking-wider rounded-full shadow-lg hover:bg-orange-600 hover:-translate-y-[1px] transition-all duration-200"
                    >
                      {expandedSections.snacks ? "View Less" : "View More"}
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === "catering" && (
              <motion.div
                key="catering"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="space-y-10"
              >
                <section className="rounded-[32px] bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,0.06)]">
                  <p className="text-xs uppercase tracking-[0.28em] text-[#6B6B6B] font-semibold">
                    Catering
                  </p>
                  <h2
                    className="mt-3 text-4xl font-semibold text-palm-dark"
                    style={{ fontFamily: "Cormorant Garamond, serif" }}
                  >
                    Premium Catering Brochure
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-palm-dark/70">
                    A quiet, refined presentation that feels like a luxury event
                    brochure — image first, then thoughtful menu choices.
                  </p>
                  <a
                    href="/Catering_Menu.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex px-8 py-3.5 bg-palm-orange text-white text-sm font-semibold uppercase tracking-wider rounded-full shadow-lg hover:bg-orange-600 hover:-translate-y-[1px] transition-all duration-200"
                  >
                    View Full Catering PDF
                  </a>
                </section>

                <div className="space-y-12">
                  {cateringSections.map((section) => (
                    <div
                      key={section.id}
                      className="grid gap-6 lg:grid-cols-[0.45fr_0.55fr] items-center rounded-[32px] bg-white p-6 shadow-[0_20px_45px_rgba(15,23,42,0.06)]"
                    >
                      <div className="overflow-hidden rounded-[28px] border border-[rgba(200,154,61,0.18)]">
                        <img
                          src={section.image}
                          alt={section.title}
                          className="h-72 w-full object-cover"
                        />
                      </div>
                      <div>
                        <h3
                          className="text-3xl font-semibold text-palm-dark mb-4"
                          style={{ fontFamily: "Cormorant Garamond, serif" }}
                        >
                          {section.title}
                        </h3>
                        <ul className="space-y-3 text-sm leading-7 text-palm-dark/75">
                          {section.items.map((item) => (
                            <li
                              key={item.id}
                              className="rounded-3xl border border-[#E6D5B2] bg-[#FFF8E8] p-4"
                            >
                              {item.title}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === "premium" && (
              <motion.div
                key="premium"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="space-y-10"
              >
                <section className="relative overflow-hidden rounded-[32px] bg-[#1E1E1E] text-white shadow-[0_20px_50px_rgba(15,23,42,0.16)]">
                  <img
                    src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1400&q=80"
                    alt="Premium catering banner"
                    className="h-96 w-full object-cover opacity-70"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <div className="relative p-8 sm:p-12 lg:p-16">
                    <p className="text-xs uppercase tracking-[0.28em] text-palm-gold font-semibold">
                      Luxury Showcase
                    </p>
                    <h2
                      className="mt-4 text-4xl sm:text-5xl font-semibold max-w-3xl"
                      style={{ fontFamily: "Cormorant Garamond, serif" }}
                    >
                      Elegant Catering Packages For Weddings, Corporate Events &
                      VIP Celebrations
                    </h2>
                    <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80">
                      Each package is crafted with refined presentation, premium
                      ingredients, and a calm premium experience that makes
                      inquiries easy for an older audience.
                    </p>
                  </div>
                </section>

                <div className="flex justify-center">
                  <a
                    href="/Catering_Menu.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="px-8 py-3.5 bg-palm-orange text-white text-sm font-semibold uppercase tracking-wider rounded-full shadow-lg hover:bg-orange-600 hover:-translate-y-[1px] transition-all duration-200"
                  >
                    View Full Catering PDF
                  </a>
                </div>

                <div className="grid gap-8 lg:grid-cols-2">
                  {premiumPackages.map((pkg) => (
                    <motion.div
                      key={pkg.id}
                      whileHover={{ y: -6 }}
                      className="overflow-hidden rounded-[32px] border border-[rgba(200,154,61,0.15)] bg-white shadow-[0_20px_45px_rgba(15,23,42,0.08)]"
                    >
                      <div className="overflow-hidden">
                        <img
                          src={pkg.image}
                          alt={pkg.title}
                          className="h-64 w-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                      </div>
                      <div className="p-8">
                        <p className="text-xs uppercase tracking-[0.24em] text-[#6B6B6B] font-semibold">
                          Package
                        </p>
                        <h3
                          className="mt-3 text-3xl font-semibold text-palm-dark"
                          style={{ fontFamily: "Cormorant Garamond, serif" }}
                        >
                          {pkg.title}
                        </h3>
                        <p className="mt-4 text-sm leading-7 text-palm-dark/75">
                          {pkg.description}
                        </p>
                        <a
                          href={CONTACT_LINKS.phone}
                          className="mt-8 inline-flex items-center justify-center rounded-full bg-palm-green px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#4d823e] transition-colors"
                        >
                          Call to Enquire
                        </a>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
