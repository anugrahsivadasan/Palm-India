import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import type { MenuItem } from "../data/dummyData";
import {
  instagramImages,
  liveCateringStations,
  regularMenuCategories,
  signatureDishes,
} from "../data/dummyData";

type MenuTab = "regular" | "catering" | "premium";

type DisplaySection = {
  id: string;
  title: string;
  description: string;
  items: MenuItem[];
  featuredImage?: string;
  showcase?: boolean;
};

const heroImages = [
  signatureDishes[1]?.image || instagramImages[0].url,
  instagramImages[2]?.url,
  liveCateringStations[0]?.image || instagramImages[3].url,
];

const sectionStyle = {
  background: "rgba(255,255,255,0.9)",
  border: "1px solid rgba(200,154,61,0.15)",
};

const scrollBy = (node: HTMLDivElement | null, direction: "left" | "right") => {
  if (!node) return;
  node.scrollBy({
    left: direction === "left" ? -760 : 760,
    behavior: "smooth",
  });
};

const pageBg = "#F8F5F0";
const palmGreen = "#0E4F3C";
const luxuryGold = "#C89A3D";

type MenuPageProps = {
  activeView: "regular" | "snacks" | "catering" | "premium";
  setActiveView: React.Dispatch<
    React.SetStateAction<"regular" | "snacks" | "catering" | "premium">
  >;
};

const heroMenuItems: MenuItem[] = [
  {
    id: 2000,
    title: "Karimeen Pollichathu",
    description:
      "Banana leaf-roasted pearl spot fish finished with a rich house masala and coconut tempering.",
    image:
      "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=900&q=80",
    tags: ["Signature", "Seafood"],
  },
  {
    id: 2001,
    title: "Thalassery Chicken Biriyani",
    description:
      "Aromatic kaima rice and tender chicken slow-cooked with saffron, cashew, and fried onions.",
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80",
    tags: ["Aromatic", "Chef Special"],
  },
  {
    id: 2002,
    title: "Kerala Parippu Vada",
    description:
      "Golden lentil fritters seasoned with curry leaf, ginger, and shallots, served hot with chutney.",
    image:
      "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=900&q=80",
    tags: ["Crispy", "Vegan"],
  },
];

const regularSections: DisplaySection[] = [
  {
    id: "appetizers",
    title: "Appetizers",
    description:
      "Crisp, aromatic starters that introduce a luxurious South Indian dining narrative.",
    items: [
      ...regularMenuCategories[0].items,
      {
        id: 2101,
        title: "Malabar Parippu Vada",
        description:
          "Golden lentil fritters with curry leaf, ginger, and red chili, served warm with mint chutney.",
        image:
          "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=900&q=80",
        tags: ["Crispy", "Vegan"],
      },
      {
        id: 2102,
        title: "Chicken Kondattam",
        description:
          "Tender chicken roast simmered in house spices and coconut oil for deep, rounded flavor.",
        image:
          "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80",
        tags: ["Spicy", "Authentic"],
      },
    ],
    featuredImage: instagramImages[5].url,
    showcase: true,
  },
  {
    id: "chicken-curries",
    title: "Chicken Curries",
    description:
      "Rich, slow-simmered chicken curries inspired by Kerala heritage and coastal spice blends.",
    items: [
      {
        id: 2201,
        title: "Malabar Pepper Chicken",
        description:
          "Succulent chicken cooked in black pepper, coconut, and toasted cumin for a silky finish.",
        image:
          "https://as2.ftcdn.net/jpg/04/26/40/87/1000_F_426408748_LtPCz9JbtgcGWwkH4qLVvdN7bk2zK1RV.jpg",
        tags: ["Peppery", "Medium Spicy"],
      },
      {
        id: 2202,
        title: "Chicken Stew (Mapas Style)",
        description:
          "Tender chicken in rich coconut milk with potatoes, cardamom, and fragrant curry leaves.",
        image:
          "https://www.budgetbytes.com/wp-content/uploads/2021/10/Chicken-Stew-V2.jpg",
        tags: ["Creamy", "Mild"],
      },
      {
        id: 2203,
        title: "Chettinad Chicken Curry",
        description:
          "Bold, layered curry with roasted spices, coconut, and a touch of tamarind.",
        image:
          "https://www.funfoodfrolic.com/wp-content/uploads/2020/11/Chicken-Chettinad-Thumbnail.jpg",
        tags: ["Bold", "Spicy"],
      },
      {
        id: 2204,
        title: "Dum Ka Chicken Curry",
        description:
          "Slow-cooked chicken finished in its own juices, with saffron and browned onion richness.",
        image:
          "https://swatisani.net/kitchen/wp-content/uploads/2015/10/IMG_9495.jpg",
        tags: ["Dum Cooked", "Aromatic"],
      },
    ],
  },
  {
    id: "beef-specialties",
    title: "Beef Specialties",
    description:
      "Robust beef dishes with aromatic roast spices and traditional Kerala technique.",
    items: [
      {
        id: 2301,
        title: "Nadan Beef Ularthiyathu",
        description:
          "Slow-roasted beef tossed with coconut slivers, curry leaves, and smoky black pepper.",
        image: regularMenuCategories[1].items[1]?.image,
        tags: ["Spicy", "Signature"],
      },
      {
        id: 2302,
        title: "Pepper Beef Fry",
        description:
          "Bold, dry-fried beef bursting with crushed black pepper, curry leaves, and fried onions.",
        image:
          "https://www.shutterstock.com/image-photo/kerala-beef-dry-fry-coconut-600nw-1793275381.jpg",
        tags: ["Fiery", "Chef Special"],
      },
      {
        id: 2303,
        title: "Beef Kerala Fry",
        description:
          "Caramelized beef with star anise, fennel, and roasted coconut for a deep, rich finish.",
        image:
          "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=80",
        tags: ["Rich", "Comfort"],
      },
      {
        id: 2304,
        title: "Dry Chili Beef",
        description:
          "Tender beef crisped in spicy chili masala and coconut fry for a luxe, bold bite.",
        image:
          "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=900&q=80",
        tags: ["Spicy", "Bold"],
      },
    ],
  },
  {
    id: "seafood",
    title: "Seafood",
    description:
      "Coastal specialties with fresh seafood, coconut, and signature Malabar flavors.",
    items: [
      {
        id: 2401,
        title: "Karimeen Pollichathu",
        description:
          "Pearl spot fish marinated in spices, wrapped in banana leaf, and slow roasted.",
        image: regularMenuCategories[1].items[0]?.image,
        tags: ["Signature", "Coastal"],
      },
      {
        id: 2402,
        title: "Alleppey Fish Curry",
        description:
          "Kerala-style fish curry with tamarind, coconut, and fresh curry leaf fragrance.",
        image:
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
        tags: ["Tangy", "Authentic"],
      },
      {
        id: 2403,
        title: "Prawn Coconut Roast",
        description:
          "Plump prawns in a rich coconut and roasted chili masala, finished with curry leaves.",
        image:
          "https://images.unsplash.com/photo-1514516870926-fe7a9d6d2c7c?auto=format&fit=crop&w=900&q=80",
        tags: ["Luxe", "Spiced"],
      },
      {
        id: 2404,
        title: "Manglorean Fish Pulimunchi",
        description:
          "Bold tamarind and pepper seafood curry with a fragrant coastal tang.",
        image:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
        tags: ["Tangy", "Coastal"],
      },
    ],
    featuredImage: signatureDishes[0]?.image,
    showcase: true,
  },
  {
    id: "vegetarian",
    title: "Vegetarian",
    description:
      "Refined vegetarian preparations rooted in Kerala tradition and seasonal produce.",
    items: [
      {
        id: 2501,
        title: "Koonu Pepper Fry",
        description:
          "Mushrooms tossed with crushed pepper, caramelized onions, and curry leaves.",
        image: regularMenuCategories[0].items[2]?.image,
        tags: ["Vegetarian", "Spicy"],
      },
      {
        id: 2502,
        title: "Ghee Roast Dosa",
        description:
          "Crisp, buttery dosa served with coconut chutney and sambar in elegant style.",
        image:
          "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=80",
        tags: ["Crispy", "Classic"],
      },
      {
        id: 2503,
        title: "Avial with Red Rice",
        description:
          "Creamy mixed vegetable curry tempered with coconut and curry leaf oil.",
        image:
          "https://thumbs.dreamstime.com/b/avial-red-rice-sadya-bowl-red-rice-avial-mixed-vegetable-curry-banana-leaf-avial-mixed-vegetable-light-196402282.jpg",
        tags: ["Herbaceous", "Comfort"],
      },
      {
        id: 2504,
        title: "Thoran Trio",
        description:
          "Seasonal vegetables stir-fried with coconut, mustard seeds, and curry leaves.",
        image:
          "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=900&q=80",
        tags: ["Fresh", "Light"],
      },
    ],
  },
  {
    id: "biriyani",
    title: "Biryani",
    description:
      "Royal dum-cooked biriyanis layered with saffron, ghee, and fine spices.",
    items: [
      {
        id: 2601,
        title: "Thalassery Chicken Biriyani",
        description:
          "Malabar-style biriyani with fragrant kaima rice, chicken, and delicate spice balance.",
        image:
          "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80",
        tags: ["Aromatic", "Classic"],
      },
      {
        id: 2602,
        title: "Lamb Mandi",
        description:
          "Slow-roasted lamb on fragrant rice with cardamom, cinnamon, and roasted nuts.",
        image:
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
        tags: ["Festive", "Rich"],
      },
      {
        id: 2603,
        title: "Vegetable Dum Biriyani",
        description:
          "Saffron-scented rice layered with roasted vegetables and toasted spices.",
        image:
          "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80",
        tags: ["Vegetarian", "Fragrant"],
      },
      {
        id: 2604,
        title: "Seafood Malabar Biriyani",
        description:
          "Succulent seafood layered into rice with kokum and coastal spices.",
        image:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
        tags: ["Coastal", "Luxury"],
      },
    ],
    featuredImage: heroImages[1],
    showcase: true,
  },
  {
    id: "mandi",
    title: "Mandi",
    description:
      "Festival-style mandi with smoky rice and premium slow-roasted meats.",
    items: [
      {
        id: 2701,
        title: "Premium Mandi Platter",
        description:
          "Bone-in lamb or chicken served with fragrant rice, nuts, and roast onions.",
        image:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
        tags: ["Celebration", "Smoky"],
      },
      {
        id: 2702,
        title: "Chicken Mandi",
        description:
          "Juicy chicken simmered in aromatic mandi broth and served with saffron rice.",
        image:
          "https://images.unsplash.com/photo-1543352634-8b0e0e9f6f1a?auto=format&fit=crop&w=900&q=80",
        tags: ["Tender", "Festive"],
      },
    ],
  },
  {
    id: "breads",
    title: "Breads",
    description:
      "An elegant selection of handcrafted breads to complement every course.",
    items: [
      {
        id: 2801,
        title: "Malabar Parotta",
        description:
          "Layered, flaky flatbread made with premium flour and butter.",
        image: regularMenuCategories[2].items[0]?.image,
        tags: ["Flaky", "Signature"],
      },
      {
        id: 2802,
        title: "Lacy Appam",
        description:
          "Soft-centered rice crepe with crisp outer lace, perfect for stew.",
        image: regularMenuCategories[2].items[1]?.image,
        tags: ["Gluten-Free", "Light"],
      },
      {
        id: 2803,
        title: "Ghee Roast Dosa",
        description:
          "Golden dosa roasted with ghee and finished with aromatic spices.",
        image:
          "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80",
        tags: ["Buttery", "Crispy"],
      },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    description:
      "A refined ending with traditional sweets, cardamom delights, and coconut cream.",
    items: [
      {
        id: 2901,
        title: "Ada Pradhaman",
        description:
          "Rich jaggery and coconut pudding finished with roasted nuts and cardamom.",
        image: regularMenuCategories[3].items[0]?.image,
        tags: ["Traditional", "Vegan"],
      },
      {
        id: 2902,
        title: "Palada Payasam",
        description:
          "Creamy milk pudding with rice flakes, a touch of saffron, and nostalgic sweetness.",
        image: regularMenuCategories[3].items[1]?.image,
        tags: ["Silky", "Classic"],
      },
      {
        id: 2903,
        title: "Coconut Pudding Trio",
        description:
          "A trio of coconut panna cotta, palm jaggery mousse, and spiced payasam.",
        image:
          "https://images.unsplash.com/photo-1598514982833-5087d30c78c5?auto=format&fit=crop&w=900&q=80",
        tags: ["Dessert", "Fresh"],
      },
    ],
  },
  {
    id: "drinks",
    title: "Drinks",
    description:
      "Elevated beverages crafted with spice, coconut, and refreshing southern warmth.",
    items: [
      {
        id: 3001,
        title: "Cardamom Lemonade",
        description:
          "Bright citrus with warm cardamom and a hint of house spice syrup.",
        image: instagramImages[1].url,
        tags: ["Refreshing", "Light"],
      },
      {
        id: 3002,
        title: "Spiced Buttermilk",
        description:
          "Cooling yogurt drink with curry leaf, ginger, and roasted cumin.",
        image: instagramImages[0].url,
        tags: ["Tangy", "Traditional"],
      },
      {
        id: 3003,
        title: "Tender Coconut Water",
        description: "Pure coconut water served chilled with a slice of lime.",
        image:
          "https://images.unsplash.com/photo-1556905055-8f358a7a47b0?auto=format&fit=crop&w=900&q=80",
        tags: ["Hydrating", "Clean"],
      },
    ],
  },
];

const cateringSections: DisplaySection[] = [
  {
    id: "welcome-drinks",
    title: "Welcome Drinks",
    description:
      "Refreshing, curated beverages to greet your guests with warmth and elegance.",
    items: [
      {
        id: 4001,
        title: "Cardamom Lemonade",
        description:
          "Sparkling citrus with fragrant green cardamom and a touch of rose.",
        image: instagramImages[1].url,
        tags: ["Refreshing", "Welcoming"],
      },
      {
        id: 4002,
        title: "Tender Coconut Water",
        description: "Pure coconut water served chilled with lime and mint.",
        image: instagramImages[0].url,
        tags: ["Clean", "Elevated"],
      },
      {
        id: 4003,
        title: "Spiced Buttermilk",
        description:
          "Cooling yogurt-based drink tempered with roasted cumin and curry leaf.",
        image:
          "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=900&q=80",
        tags: ["Traditional", "Comfort"],
      },
    ],
    featuredImage: liveCateringStations[1]?.image || instagramImages[3].url,
    showcase: true,
  },
  {
    id: "appetizers",
    title: "Appetizers",
    description:
      "Tasting plates designed for gatherings, with shareable textures and bold aromas.",
    items: [
      {
        id: 4101,
        title: "Parippu Vada Platter",
        description:
          "A generous arrangement of crisp lentil fritters with chutney and spice.",
        image: instagramImages[5].url,
        tags: ["Crispy", "Welcoming"],
      },
      {
        id: 4102,
        title: "Kerala Fish Cutlets",
        description:
          "Golden fish cakes seasoned with coconut and curry leaf, perfect for receptions.",
        image:
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
        tags: ["Seafood", "Savory"],
      },
      {
        id: 4103,
        title: "Banana Chips & Spiced Peanuts",
        description:
          "Crunchy coastal snacks wrapped in warm toddy vinegar and chili.",
        image:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
        tags: ["Classic", "Shareable"],
      },
    ],
  },
  {
    id: "curries",
    title: "Curries",
    description:
      "A polished selection of simmered dishes for banquet-style catering.",
    items: [
      {
        id: 4201,
        title: "Malabar Fish Curry",
        description:
          "Fresh fish in tangy coconut curry with kokum and green chili.",
        image: regularMenuCategories[1].items[3]?.image,
        tags: ["Coastal", "Balanced"],
      },
      {
        id: 4202,
        title: "Nadan Beef Ularthiyathu",
        description:
          "Dry-roasted beef with coconut, black pepper, and curry leaf fragrance.",
        image: regularMenuCategories[1].items[1]?.image,
        tags: ["Robust", "Spicy"],
      },
      {
        id: 4203,
        title: "Chicken Stew",
        description:
          "Creamy coconut chicken stew with potatoes, carrots, and mild spice.",
        image: regularMenuCategories[1].items[2]?.image,
        tags: ["Comfort", "Mild"],
      },
    ],
  },
  {
    id: "seafood",
    title: "Seafood",
    description:
      "Coastal seafood presentations for events, with elegant plating and rich flavor.",
    items: [
      {
        id: 4301,
        title: "Karimeen Pollichathu",
        description:
          "Pearl spot fish roasted in banana leaf with house masala.",
        image: signatureDishes[0]?.image,
        tags: ["Premium", "Traditional"],
      },
      {
        id: 4302,
        title: "Prawn Coconut Roast",
        description:
          "Seasonal prawns cooked with coconut masala and curry leaf tempering.",
        image:
          "https://images.unsplash.com/photo-1514516870926-fe7a9d6d2c7c?auto=format&fit=crop&w=900&q=80",
        tags: ["Luxe", "Spiced"],
      },
    ],
  },
  {
    id: "rice",
    title: "Rice",
    description:
      "Fragrant rice preparations to anchor your curated catering experience.",
    items: [
      {
        id: 4401,
        title: "Ghee Rice",
        description:
          "Saffron-scented rice finished with ghee, fried onions, and toasted nuts.",
        image: regularMenuCategories[2].items[2]?.image,
        tags: ["Aromatic", "Classic"],
      },
      {
        id: 4402,
        title: "Coconut Rice",
        description: "Creamy rice infused with fresh coconut and mild spices.",
        image:
          "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=900&q=80",
        tags: ["Soft", "Comfort"],
      },
      {
        id: 4403,
        title: "Lemon Rice",
        description:
          "Bright rice with curry leaf, mustard seed, and roasted cashew crunch.",
        image:
          "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=900&q=80",
        tags: ["Zesty", "Light"],
      },
    ],
  },
  {
    id: "biriyani",
    title: "Biriyani",
    description:
      "Dum-cooked biriyanis crafted for weddings, corporate celebrations, and family feasts.",
    items: [
      {
        id: 4501,
        title: "Thalassery Chicken Biriyani",
        description:
          "Aromatic chicken biriyani layered with nuts, raisins, and saffron.",
        image: heroMenuItems[1].image,
        tags: ["Aromatic", "Royal"],
      },
      {
        id: 4502,
        title: "Lamb Mandi",
        description:
          "Smoky lamb mandi served with fragrant rice, craft spices, and ghee.",
        image:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
        tags: ["Festive", "Premium"],
      },
    ],
    featuredImage: heroImages[0],
    showcase: true,
  },
  {
    id: "mandi",
    title: "Mandi",
    description:
      "Signature mandi presentations for grand celebrations and premium gatherings.",
    items: [
      {
        id: 4601,
        title: "Premium Mandi Platter",
        description:
          "Slow-roasted meats with fragrant rice and ceremonial toppings.",
        image:
          "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80",
        tags: ["Grandeur", "Smoky"],
      },
      {
        id: 4602,
        title: "Chicken Mandi",
        description:
          "Tender chicken layered into aromatic mandi rice with toasted almonds.",
        image:
          "https://images.unsplash.com/photo-1532634726-8b9fb998e7c7?auto=format&fit=crop&w=900&q=80",
        tags: ["Savory", "Festive"],
      },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    description: "Sweet, elegant conclusions designed for premium event menus.",
    items: [
      {
        id: 4701,
        title: "Ada Pradhaman",
        description:
          "Slow-cooked jaggery and coconut pudding finished with roasted nuts.",
        image: regularMenuCategories[3].items[0]?.image,
        tags: ["Warm", "Decadent"],
      },
      {
        id: 4702,
        title: "Palada Payasam",
        description:
          "Creamy milk pudding with rice flakes and fragrant cardamom.",
        image: regularMenuCategories[3].items[1]?.image,
        tags: ["Silky", "Classic"],
      },
    ],
  },
  {
    id: "catering-packages",
    title: "Catering Packages",
    description:
      "Curated packages for weddings, corporate events, and family celebrations.",
    items: [
      {
        id: 4801,
        title: "Royal Feast Package",
        description:
          "Traditional Kerala feast with premium curries, breads, biriyani, and desserts.",
        image: liveCateringStations[2]?.image || instagramImages[4].url,
        tags: ["Royal", "Complete"],
      },
      {
        id: 4802,
        title: "Platinum Catering Package",
        description:
          "Chef-curated multi-course menu with live counters and luxury presentation.",
        image: liveCateringStations[1]?.image || instagramImages[3].url,
        tags: ["Luxury", "Event-Worthy"],
      },
      {
        id: 4803,
        title: "Signature Celebration Package",
        description:
          "Elevated South Indian menu designed for executive and intimate gatherings.",
        image: instagramImages[2].url,
        tags: ["Refined", "Premium"],
      },
    ],
  },
];

const premiumSections: DisplaySection[] = [
  {
    id: "premium-specials",
    title: "Premium Specials",
    description:
      "Chef-curated signature dishes with luxury seafood, festival platters, and premium tasting experiences.",
    items: [
      {
        id: 5001,
        title: "Chef's Kerala Tasting Plate",
        description:
          "A curated selection of the finest Kerala specialties plated with editorial refinement.",
        image: instagramImages[4].url,
        tags: ["Chef Recommended", "Tasting"],
      },
      {
        id: 5002,
        title: "Royal Seafood Feast",
        description:
          "A grand seafood presentation featuring prawns, fish, and coastal flavors.",
        image: signatureDishes[0]?.image,
        tags: ["Seafood", "Festival"],
      },
    ],
    featuredImage: signatureDishes[0]?.image,
    showcase: true,
  },
  {
    id: "premium-seafood",
    title: "Seafood Showcase",
    description:
      "Larger-than-life seafood dishes with premium ingredients and chef-led presentation.",
    items: [
      {
        id: 5101,
        title: "Grilled King Prawn Platter",
        description:
          "Charred prawns served with coconut foam and spiced butter sauce.",
        image:
          "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=900&q=80",
        tags: ["Premium", "Coastal"],
      },
      {
        id: 5102,
        title: "Seafood Coconut Curry",
        description:
          "Mixed seafood simmered in a velvety coconut masala with curry leaf aroma.",
        image: instagramImages[2].url,
        tags: ["Rich", "Elegant"],
      },
    ],
  },
  {
    id: "premium-biriyani",
    title: "Biriyani Collection",
    description:
      "Grand biriyani compositions made for luxury dining and celebratory occasions.",
    items: [
      {
        id: 5201,
        title: "Royal Malabar Biriyani",
        description:
          "Fine-textured rice layered with saffron, nuts, and slow-cooked meats.",
        image: heroImages[1],
        tags: ["Signature", "Festive"],
      },
      {
        id: 5202,
        title: "Seafood Dum Biriyani",
        description:
          "A coastal biriyani with tender seafood and aromatic dum-cooking technique.",
        image:
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
        tags: ["Luxe", "Craft"],
      },
    ],
    featuredImage: heroImages[0],
    showcase: true,
  },
  {
    id: "festival-platter",
    title: "Festival Platters",
    description:
      "Opulent platters created for festival banquets, with premium accompaniments.",
    items: [
      {
        id: 5301,
        title: "Royal Sadhya Platter",
        description:
          "A ceremonial spread of traditional Kerala dishes plated with luxury details.",
        image:
          "https://images.unsplash.com/photo-1510573606615-4c5b904e8e1f?auto=format&fit=crop&w=900&q=80",
        tags: ["Traditional", "Grand"],
      },
      {
        id: 5302,
        title: "Premium Mandi Platter",
        description:
          "Smoky mandi rice with slow-roasted lamb and festive garnishes.",
        image:
          "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80",
        tags: ["Festival", "Smoky"],
      },
    ],
  },
];

export const Menu: React.FC<MenuPageProps> = ({
  activeView,
  setActiveView,
}) => {
  const [activeTab, setActiveTab] = useState<MenuTab>(activeView);
  const [activeSection, setActiveSection] = useState<string>("appetizers");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const carouselRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const id = "palm-india-menu-fonts";
    if (!document.getElementById(id)) {
      const link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600;700&family=Inter:wght@300;400;600;700&display=swap";
      document.head.appendChild(link);
    }
  }, []);

  const sectionData = useMemo<DisplaySection[]>(() => {
    if (activeTab === "catering") return cateringSections;
    if (activeTab === "premium") return premiumSections;
    return regularSections;
  }, [activeTab]);

  useEffect(() => {
    if (!sectionData.length) return;
    setActiveSection(sectionData[0].id);
  }, [sectionData]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.2, 0.45] },
    );

    sectionData.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [sectionData]);

  const tabs = [
    { id: "regular" as const, label: "Regular Menu" },
    { id: "catering" as const, label: "Catering Menu" },
    { id: "premium" as const, label: "Premium Counter" },
  ];

  useEffect(() => {
    setActiveTab(activeView);
  }, [activeView]);

  const categories = sectionData.map((section) => ({
    id: section.id,
    title: section.title,
  }));

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;
    element.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileNavOpen(false);
  };

  return (
    <div
      className="w-full bg-[#F8F5F0]"
      style={{
        backgroundColor: pageBg,
        fontFamily: "Inter, system-ui, sans-serif",
      }}
    >
      <div className="mx-auto w-[95%] max-w-[1700px] py-8 mt-4">
        <section className="grid gap-6 lg:grid-cols-[0.45fr_0.55fr] items-center min-h-[52vh]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-5"
          >
            <span className="inline-flex items-center gap-3 text-[21px] uppercase tracking-[0.4em] text-[#6B6B6B] font-semibold">
              <span className="inline-block h-px w-10 bg-[#C89A3D]" />
              Palm India Menu
            </span>
            <h1
              className="text-4xl sm:text-5xl md:text-6xl font-semibold leading-tight"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                color: "#1E1E1E",
              }}
            >
              Explore Our Culinary Collection
            </h1>
            <p className="text-sm leading-8 text-[#4F4F4F]">
              A luxury South Indian menu experience with elevated imagery, rich
              flavors, and beautiful editorial sections crafted for premium
              dining.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative overflow-hidden rounded-[36px] bg-[#fff6ea] shadow-[0_28px_80px_rgba(15,23,42,0.12)]"
            style={{ minHeight: "44vh" }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(200,154,61,0.22),transparent_30%)]" />
            <div className="absolute inset-y-6 left-4 right-4 grid gap-4 lg:grid-cols-2">
              <div className="overflow-hidden rounded-[28px] border border-[rgba(200,154,61,0.18)] bg-white shadow-[0_20px_45px_rgba(15,23,42,0.08)]">
                <img
                  src={heroImages[1]}
                  alt="Luxury South Indian dish"
                  className="h-full w-full min-h-[300px] object-cover"
                />
              </div>
              <div className="grid gap-4">
                <div className="overflow-hidden rounded-[28px] border border-[rgba(200,154,61,0.18)] bg-white shadow-[0_20px_45px_rgba(15,23,42,0.08)]">
                  <img
                    src={heroImages[0]}
                    alt="Premium seafood plate"
                    className="h-[41vh] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-[28px] border border-[rgba(200,154,61,0.18)] bg-white shadow-[0_20px_45px_rgba(15,23,42,0.08)]">
                  <img
                    src={heroImages[2]}
                    alt="Food collage"
                    className="h-[18vh] min-h-[180px] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <nav className="sticky top-20 z-30 mt-6 rounded-full bg-white/95 px-4 py-4 shadow-[0_15px_40px_rgba(15,23,42,0.08)] backdrop-blur-sm border border-[rgba(200,154,61,0.14)]">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setMobileNavOpen(false);
                  }}
                  className="rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300"
                  style={{
                    background: active
                      ? `linear-gradient(135deg, ${palmGreen}, ${luxuryGold})`
                      : "#fff",
                    color: active ? "#fff" : "#1E1E1E",
                    border: active
                      ? `1px solid ${luxuryGold}`
                      : "1px solid rgba(0,0,0,0.06)",
                    boxShadow: active
                      ? "0 14px 35px rgba(47,79,56,0.14)"
                      : "none",
                    fontFamily: "Cormorant Garamond, serif",
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </nav>

        <main className="grid gap-8 lg:grid-cols-[0.25fr_0.75fr] lg:gap-8 py-6">
          <aside className="hidden lg:block">
            <div className="sticky top-[108px] space-y-3 rounded-[28px] border border-[rgba(200,154,61,0.15)] bg-white/95 p-4 shadow-[0_18px_50px_rgba(15,23,42,0.05)]">
              {categories.map((category) => {
                const selected = activeSection === category.id;
                return (
                  <button
                    key={category.id}
                    onClick={() => scrollToSection(category.id)}
                    className="flex h-[68px] w-full items-center rounded-[18px] px-4 text-left transition-all duration-300"
                    style={{
                      background: selected ? palmGreen : "transparent",
                      color: selected ? "#fff" : "#1E1E1E",
                      border: selected
                        ? `1px solid ${luxuryGold}`
                        : "1px solid rgba(0,0,0,0.06)",
                    }}
                  >
                    <span
                      className="mr-4 h-3 w-3 rounded-full"
                      style={{
                        background: selected ? luxuryGold : "rgba(0,0,0,0.12)",
                      }}
                    />
                    <span
                      className="text-sm font-semibold"
                      style={{ fontFamily: "Cormorant Garamond, serif" }}
                    >
                      {category.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
              >
                <div className="lg:hidden">
                  <button
                    onClick={() => setMobileNavOpen((prev) => !prev)}
                    className="flex w-full items-center justify-between rounded-[28px] border border-[rgba(0,0,0,0.08)] bg-white px-5 py-4 text-left font-semibold shadow-sm"
                    style={{ fontFamily: "Cormorant Garamond, serif" }}
                  >
                    <span>
                      {categories.find(
                        (category) => category.id === activeSection,
                      )?.title || "Browse categories"}
                    </span>
                    <span className="text-sm text-[#6B6B6B]">
                      {mobileNavOpen ? "Close" : "Browse"}
                    </span>
                  </button>
                  {mobileNavOpen && (
                    <div className="mt-4 space-y-3 rounded-[28px] border border-[rgba(200,154,61,0.15)] bg-white p-4 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
                      {categories.map((category) => (
                        <button
                          key={category.id}
                          onClick={() => scrollToSection(category.id)}
                          className="flex w-full items-center gap-3 rounded-[20px] px-4 py-3 text-left transition hover:bg-[#F8F5F0]"
                          style={{
                            color:
                              activeSection === category.id
                                ? palmGreen
                                : "#1E1E1E",
                            fontWeight:
                              activeSection === category.id ? 700 : 500,
                          }}
                        >
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{
                              background:
                                activeSection === category.id
                                  ? palmGreen
                                  : "rgba(0,0,0,0.15)",
                            }}
                          />
                          <span>{category.title}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-16">
                  {sectionData.map((section) => {
                    const isFeatured = section.showcase;
                    return (
                      <section
                        key={section.id}
                        id={section.id}
                        className="space-y-6 scroll-mt-28"
                      >
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                          <div>
                            <p className="text-xs uppercase tracking-[0.32em] text-[#6B6B6B] font-semibold">
                              {activeTab === "premium"
                                ? "Signature Menu"
                                : "Category"}
                            </p>
                            <h2
                              className="mt-3 text-3xl font-semibold leading-tight"
                              style={{
                                fontFamily: "Cormorant Garamond, serif",
                                color: "#1E1E1E",
                              }}
                            >
                              {section.title}
                            </h2>
                            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#5E5E5E]">
                              {section.description}
                            </p>
                          </div>
                          {isFeatured && (
                            <div className="inline-flex rounded-full border border-[rgba(200,154,61,0.2)] bg-[#FFF8E8] px-4 py-2 text-xs uppercase tracking-[0.24em] text-[#6B6B6B]">
                              Featured Showcase
                            </div>
                          )}
                        </div>

                        {isFeatured ? (
                          <motion.div
                            className="grid gap-6 lg:grid-cols-[0.55fr_0.45fr]"
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                          >
                            <div
                              className="overflow-hidden rounded-[32px]"
                              style={sectionStyle}
                            >
                              <img
                                src={
                                  section.featuredImage ||
                                  section.items[0]?.image
                                }
                                alt={section.title}
                                className="h-full w-full min-h-[420px] object-cover"
                              />
                            </div>
                            <div className="rounded-[32px] border border-[rgba(200,154,61,0.15)] bg-white p-8 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
                              <p className="text-sm uppercase tracking-[0.3em] text-[#6B6B6B] font-semibold">
                                Editorial
                              </p>
                              <h3
                                className="mt-4 text-3xl font-semibold leading-tight"
                                style={{
                                  fontFamily: "Cormorant Garamond, serif",
                                  color: "#1E1E1E",
                                }}
                              >
                                {section.title} Collection
                              </h3>
                              <p className="mt-4 text-sm leading-7 text-[#5E5E5E]">
                                {section.description}
                              </p>
                              <div className="mt-8 grid gap-4">
                                {section.items.slice(0, 3).map((item) => (
                                  <div
                                    key={item.id}
                                    className="rounded-[24px] border border-[rgba(200,154,61,0.12)] bg-[#F8F5F0] p-5"
                                  >
                                    <p
                                      className="text-sm font-semibold text-[#1E1E1E]"
                                      style={{
                                        fontFamily: "Cormorant Garamond, serif",
                                      }}
                                    >
                                      {item.title}
                                    </p>
                                    <p className="mt-2 text-sm leading-6 text-[#5E5E5E]">
                                      {item.description}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        ) : (
                          <div className="relative">
                            <button
                              onClick={() =>
                                scrollBy(
                                  carouselRefs.current[section.id],
                                  "left",
                                )
                              }
                              className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full border border-[rgba(0,0,0,0.08)] bg-white/90 p-3 shadow-lg transition hover:-translate-x-1"
                              aria-label="Scroll left"
                            >
                              <FaChevronLeft className="text-sm" />
                            </button>
                            <button
                              onClick={() =>
                                scrollBy(
                                  carouselRefs.current[section.id],
                                  "right",
                                )
                              }
                              className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full border border-[rgba(0,0,0,0.08)] bg-white/90 p-3 shadow-lg transition hover:translate-x-1"
                              aria-label="Scroll right"
                            >
                              <FaChevronRight className="text-sm" />
                            </button>

                            <div
                              ref={(node) => {
                                if (node)
                                  carouselRefs.current[section.id] = node;
                              }}
                              className="flex gap-6 overflow-x-auto py-4 pr-6"
                              style={{
                                scrollSnapType: "x mandatory",
                                WebkitOverflowScrolling: "touch",
                              }}
                            >
                              {section.items.map((item) => (
                                <motion.article
                                  key={item.id}
                                  whileHover={{ y: -8 }}
                                  className="min-w-[300px] max-w-[380px] snap-start overflow-hidden rounded-[32px] border border-[rgba(200,154,61,0.15)] bg-white shadow-[0_20px_45px_rgba(15,23,42,0.06)] transition duration-300"
                                  style={{ minHeight: "500px" }}
                                >
                                  <div className="relative h-[75%] overflow-hidden">
                                    <img
                                      src={item.image}
                                      alt={item.title}
                                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                                    />
                                    {item.tags?.[0] && (
                                      <span className="absolute left-4 top-4 rounded-full border border-white/80 bg-white/90 px-3 py-1 text-[11px] uppercase tracking-[0.28em] text-[#4F4F4F] shadow-sm">
                                        {item.tags[0]}
                                      </span>
                                    )}
                                  </div>
                                  <div className="p-6">
                                    <h3
                                      className="text-2xl font-semibold leading-tight"
                                      style={{
                                        fontFamily: "Cormorant Garamond, serif",
                                        color: "#1E1E1E",
                                      }}
                                    >
                                      {item.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-7 text-[#5E5E5E]">
                                      {item.description}
                                    </p>
                                  </div>
                                </motion.article>
                              ))}
                            </div>
                          </div>
                        )}
                      </section>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
};
