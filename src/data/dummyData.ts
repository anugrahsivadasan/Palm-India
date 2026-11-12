export interface HeroSlide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
}

export interface Dish {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
}

export interface CateringCategory {
  id: number;
  title: string;
  tagline: string;
  description: string;
  image: string;
  features: string[];
}

export interface WhyChooseUsItem {
  id: number;
  title: string;
  description: string;
  iconName: string; // Used to determine which React Icon to render
}

export interface Review {
  id: number;
  author: string;
  rating: number;
  text: string;
  date: string;
  eventType: string;
}

export interface MenuItem {
  id: number;
  title: string;
  description: string;
  image: string;
  price?: string;
  tags?: string[];
}

export interface MenuCategory {
  categoryName: string;
  items: MenuItem[];
}

export interface ComboMenuSection {
  id: number;
  title: string;
  description: string;
  badge: string;
  featuredImage: string;
  items: Array<{
    id: number;
    title: string;
    description: string;
    price: string;
    tags: string[];
    includes: string[];
  }>;
}

// WhatsApp and Instagram links (Template redirects)
export const CONTACT_LINKS = {
  phone: "tel:+15557256677",
  whatsapp:
    "https://wa.me/10000000000?text=Hello%20Palm%20India%2C%20I%20would%20like%20to%20inquire%20about%20your%20catering%20services.",
  instagram: "https://instagram.com/palmindia_catering",
};

export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=1920&q=80",
    title: "Serving delicious   traditional Indian cuisines.",
    subtitle: "Premium Catering & Traditional Malabar Cuisine Across America",
    primaryCtaText: "Explore Menu",
    primaryCtaLink: "menu",
    secondaryCtaText: "Book Catering",
    secondaryCtaLink: "phone",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Crafting Exquisite Catering Experiences",
    subtitle:
      "From Elegant Weddings to Corporate Galas - Curated Taste of the Tropics",
    primaryCtaText: "Catering Showcase",
    primaryCtaLink: "menu", // will point to Menu page catering tabs
    secondaryCtaText: "Inquire Now",
    secondaryCtaLink: "phone",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1920&q=80",
    title: "A Culinary Journey to God's Own Country",
    subtitle:
      "Every dish crafted with hand-ground spices and premium ingredients",
    primaryCtaText: "View Signature Dishes",
    primaryCtaLink: "signature", // scroll to signature section
    secondaryCtaText: "Contact Us",
    secondaryCtaLink: "phone",
  },
];

export const signatureDishes: Dish[] = [
  {
    id: 1,
    title: "Karimeen Pollichathu",
    category: "Seafood Specialty",
    description:
      "Pearl spot fish marinated in Kerala spices, wrapped in a banana leaf, and slow-roasted to lock in rich, smoky flavors.",
    image:
      "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=800&q=80",
    tags: ["Best Seller", "Authentic", "Medium Spicy"],
  },
  {
    id: 2,
    title: "Malabar Beef Fry (Ularthiyathu)",
    category: "Beef & Meat",
    description:
      "Slow-roasted tender beef chunks sautéed with coconut slices, curry leaves, and a secret house spice blend.",
    image:
      "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=800&q=80",
    tags: ["Traditional", "Spicy", "Chef Signature"],
  },
  {
    id: 3,
    title: "Appam with Chicken Stew",
    category: "Breakfast & Mains",
    description:
      "Fluffy, lace-edged fermented rice pancakes paired with a delicate, creamy coconut milk gravy simmered with potatoes and tender chicken.",
    image:
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
    tags: ["Mild", "Gluten-Free Appam", "Must Try"],
  },
  {
    id: 4,
    title: "Thalassery Chicken Biryani",
    category: "Rice Specialties",
    description:
      "Premium Kaima rice layered with marinated chicken, fried onions, cashews, and raisins, cooked dum-style for an earthy aroma.",
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80",
    tags: ["Traditional Dum", "Aromatic"],
  },
  {
    id: 5,
    title: "Kerala Sadhya Feast (Assorted)",
    category: "Signature Platter",
    description:
      "A ceremonial multi-course vegetarian feast served on a banana leaf, featuring Avial, Thoran, Sambar, Payasam, and more.",
    image:
      "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=800&q=80",
    tags: ["Vegetarian", "Royal", "Rich Heritage"],
  },
  {
    id: 6,
    title: "Parippu Vada & Spicy Chutney",
    category: "Traditional Snacks",
    description:
      "Crispy, golden-fried lentil fritters seasoned with chopped shallots, ginger, and green chilies, served hot with mint chutney.",
    image:
      "https://www.shutterstock.com/image-photo/dal-vada-parippu-fritters-made-600nw-2552527889.jpg",
    tags: ["Vegan Option", "Crispy Snack"],
  },
];

export const cateringServices: CateringCategory[] = [
  {
    id: 1,
    title: "Regular Catering",
    tagline: "Perfect for Family Gatherings & Socials",
    description:
      "Host with ease using our classic Kerala hospitality. We deliver freshly prepared authentic delicacies hot and ready to be served, tailoring quantities to your guest list.",
    image:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=80",
    features: [
      "Customizable menus for any group size",
      "Delivered in professional thermal warming containers",
      "Comprehensive setups including plates and cutlery",
      "Attentive menu planning to balance vegetarian & non-vegetarian selections",
    ],
  },
  {
    id: 2,
    title: "Live Catering",
    tagline: "Sizzling Dosas & Fluffy Appams Made Right in Front of You",
    description:
      "Elevate your celebration with interactive, live-action counters. Our skilled chefs grill golden, crispy dosas and swirl delicate, lacy appams right before your guests' eyes.",
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
    features: [
      "Live Dosa Station with 5+ premium fillings",
      "Live Appam Station served hot with matching curries",
      "Professional chef-manned live counter setup",
      "Visual and theatrical food experience that wows guests",
    ],
  },
  {
    id: 3,
    title: "Premium Catering",
    tagline: "Exclusive Banquets & Grand Weddings",
    description:
      "A complete end-to-end luxury dining experience. From lavish setups with premium chafing dishes to fully decorated banana-leaf Sadhya setups, we treat your guests to royal standards.",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
    features: [
      "Traditional Kerala Sadya on real banana leaves",
      "Premium luxury gold-accented buffet display setups",
      "Highly trained uniformed hospitality staff",
      "Dedicated event managers coordinating the banquet timeline",
    ],
  },
];

export const corporateCatering = {
  title: "Corporate Catering & Business Gatherings",
  subtitle: "Sleek, professional dining solutions with exotic Kerala flair",
  description:
    "Ditch the generic sandwiches and treat your team, clients, and partners to an unforgettable culinary journey. From boardroom lunches and team building seminars to grand corporate conferences, we provide punctual, polished, and delicious catering services configured for professional schedules.",
  image:
    "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
  highlights: [
    "Corporate accounts and simplified billing",
    "Individual boxed-meal options or premium buffet spreads",
    "Punctual delivery and swift, quiet setup",
    "Flexible menus catering to vegetarian, gluten-free, and halal diets",
  ],
  ctaText: "Request Corporate Proposal",
};

export const comboMenuData: ComboMenuSection[] = [
  {
    id: 1,
    title: "Family Feast Combo",
    description: "A generous spread for shared dinners and celebrations.",
    badge: "Most Popular",
    featuredImage:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=80",
    items: [
      {
        id: 101,
        title: "Chicken Biriyani Tray",
        description:
          "Aromatic rice layered with spiced chicken, caramelized onions and herbs.",
        price: "$42",
        tags: ["Signature", "Family Size"],
        includes: ["Chicken biryani", "Raita", "Cucumber salad", "Pickles"],
      },
      {
        id: 102,
        title: "Kerala Beef Fry Platter",
        description:
          "Slow-fried beef with pepper, curry leaf and roasted coconut finish.",
        price: "$36",
        tags: ["Spicy", "Chef Favorite"],
        includes: ["Beef fry", "Parotta", "Mint chutney", "Onion relish"],
      },
    ],
  },
  {
    id: 2,
    title: "Weekend Gathering Combo",
    description:
      "A lighter, party-friendly selection with easy sharing dishes.",
    badge: "Party Ready",
    featuredImage:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80",
    items: [
      {
        id: 201,
        title: "Snack Board Deluxe",
        description:
          "Parippu vada, chicken cutlets and crispy fritters with house chutneys.",
        price: "$28",
        tags: ["Snackable", "Crowd Pleaser"],
        includes: ["4 snack varieties", "Mint chutney", "Tamarind dip"],
      },
      {
        id: 202,
        title: "Appam & Stew Set",
        description:
          "Fluffy appams served with creamy chicken stew and fresh herbs.",
        price: "$32",
        tags: ["Comforting", "Traditional"],
        includes: ["Appam", "Chicken stew", "Pickled onions", "Coconut relish"],
      },
    ],
  },
  {
    id: 3,
    title: "Premium Event Combo",
    description:
      "An elevated banquet experience for weddings and executive dining.",
    badge: "Luxury",
    featuredImage:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80",
    items: [
      {
        id: 301,
        title: "Grand Sadya Plate",
        description:
          "A traditional banana leaf spread with curries, rice and festive sides.",
        price: "$48",
        tags: ["Festive", "Banana Leaf"],
        includes: ["Sadya staples", "Avial", "Sambar", "Payasam"],
      },
      {
        id: 302,
        title: "Luxury Seafood Duo",
        description:
          "Karimeen pollichathu and prawn roast with a refined coastal finish.",
        price: "$54",
        tags: ["Seafood", "Premium"],
        includes: [
          "Karimeen pollichathu",
          "Prawn roast",
          "Rice pilaf",
          "Coconut chutney",
        ],
      },
    ],
  },
];

export const whyChooseUs: WhyChooseUsItem[] = [
  {
    id: 1,
    title: "100% Authentic Ingredients",
    description:
      "We source our key spices directly from Kerala and grind them in-house, ensuring that unmistakable warmth and aroma in every bite.",
    iconName: "GiChiliPepper",
  },
  {
    id: 2,
    title: "Experienced Catering Team",
    description:
      "Our culinary staff has spent decades managing grand wedding feasts and high-level corporate banquets across the United States.",
    iconName: "GiChefToque",
  },
  {
    id: 3,
    title: "Customizable Menus",
    description:
      "Every celebration is unique. We work closely with you to curate menus matching your tastes, dietary preferences, and event themes.",
    iconName: "MdRestaurantMenu",
  },
  {
    id: 4,
    title: "Premium Presentation",
    description:
      "We don't just serve food; we design visual experiences. Our gold-accented setups, live tables, and elegant plating elevate any space.",
    iconName: "MdOutlineDesignServices",
  },
  {
    id: 5,
    title: "Outstanding USA Coverage",
    description:
      "Punctual, fully insured, and equipped to travel to your venue, ensuring flawless execution wherever you choose to celebrate.",
    iconName: "BiMapPin",
  },
];

export const customerReviews: Review[] = [
  {
    id: 1,
    author: "Rohan & Meera Nair",
    rating: 5,
    text: "Palm India catered our wedding in New Jersey with a traditional Sadhya served on banana leaves. Our guests, many of whom flew in from India, were absolutely stunned by the authenticity. The team was incredibly professional and organized!",
    date: "April 2026",
    eventType: "Wedding Catering",
  },
  {
    id: 2,
    author: "Sarah Jenkins",
    rating: 5,
    text: "We booked the Live Dosa station for our firm's annual retreat. It was a massive hit! Having the chef spin hot, crispy cheese and masala dosas on demand created such a fun atmosphere. Highly recommend for corporate events.",
    date: "May 2026",
    eventType: "Corporate Live Station",
  },
  {
    id: 3,
    author: "Dr. Anirudh Kurup",
    rating: 5,
    text: "The food was spectacular, but the service was what made it premium. They handled a 200-person housewarming ceremony with total grace. The beef fry and Appam with stew tasted just like my mother's recipe from Kottayam.",
    date: "March 2026",
    eventType: "Housewarming Party",
  },
  {
    id: 4,
    author: "Vikram Chatterjee",
    rating: 5,
    text: "Excellent Malabar biryani and fish curry. We order catering from them for our family gatherings every year. Extremely consistent quality, generous portions, and very easy to coordinate with via WhatsApp.",
    date: "January 2026",
    eventType: "Family Reunion",
  },
];

export const instagramImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=600&q=80",
    alt: "Fresh spices grind",
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=600&q=80",
    alt: "Cooking pot and fire",
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80",
    alt: "Plated curry",
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=600&q=80",
    alt: "Banquet setup",
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=600&q=80",
    alt: "Parippu Vada",
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
    alt: "Traditional Kerala Meal",
  },
];

// Menu Page Specific data (Tab-based: Regular, Live Catering, Premium Catering)
export const regularMenuCategories: MenuCategory[] = [
  {
    categoryName: "Appetizers & Starters",
    items: [
      {
        id: 101,
        title: "Malabar Parippu Vada",
        description:
          "Coarse lentil fritters seasoned with fresh ginger, shallots, curry leaves, and green chilies.",
        image:
          "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=800&q=80",
        tags: ["Crispy", "Vegan"],
      },
      {
        id: 102,
        title: "Kerala Kozhi Porichathu (Fried Chicken)",
        description:
          "Bone-in chicken marinated in a fiery paste of Kashmiri chili, fennel, and garlic, deep-fried to perfection with crispy curry leaves.",
        image:
          "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=800&q=80",
        tags: ["Spicy", "Crispy"],
      },
      {
        id: 103,
        title: "Koonu Pepper Fry (Mushroom)",
        description:
          "Fresh button mushrooms tossed with crushed black pepper, caramelized onions, shallots, and fresh curry leaves.",
        image:
          "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80",
        tags: ["Vegetarian", "Medium Spicy"],
      },
    ],
  },
  {
    categoryName: "Traditional Mains",
    items: [
      {
        id: 104,
        title: "Karimeen Pollichathu",
        description:
          "Authentic Pearl Spot fish wrapped in banana leaves with rich, spicy masala and pan-grilled.",
        image:
          "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=800&q=80",
        tags: ["Signature", "Seafood"],
      },
      {
        id: 105,
        title: "Nadan Beef Ularthiyathu",
        description:
          "Slow-roasted beef cubes tossed with roasted coconut pieces, ginger-garlic paste, and traditional spices.",
        image:
          "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=800&q=80",
        tags: ["Very Spicy", "Iconic"],
      },
      {
        id: 106,
        title: "Chicken Stew (Mapas Style)",
        description:
          "Tender chicken cooked in rich, first-press coconut milk with potatoes, carrots, green chilies, and a hint of cardamom.",
        image:
          "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
        tags: ["Mild", "Creamy"],
      },
      {
        id: 107,
        title: "Malabar Fish Curry",
        description:
          "Seer fish cooked in a tangy sauce made of kokum (kudampuli), raw mango, and fresh grated coconut paste.",
        image:
          "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=800&q=80",
        tags: ["Tangy", "Medium Spicy"],
      },
    ],
  },
  {
    categoryName: "Breads & Rice Accoutrements",
    items: [
      {
        id: 108,
        title: "Malabar Parotta",
        description:
          "Multi-layered, flaky flatbread made from premium flour, beaten and stretched into thin layers before griddle-toasting.",
        image:
          "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=800&q=80",
        tags: ["Flaky", "Must Have"],
      },
      {
        id: 109,
        title: "Lacy Appam",
        description:
          "Fermented rice and coconut milk bowl-shaped crepes, soft and spongy in the center with thin, crispy edges.",
        image:
          "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
        tags: ["Gluten-Free", "Light"],
      },
      {
        id: 110,
        title: "Thalassery Dum Rice",
        description:
          "Highly aromatic, small-grained Kaima rice cooked in clarified butter (ghee) with whole spices and fried onion toppings.",
        image:
          "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80",
        tags: ["Aromatic"],
      },
    ],
  },
  {
    categoryName: "Desserts & Payasams",
    items: [
      {
        id: 111,
        title: "Ada Pradhaman",
        description:
          "A rich, traditional pudding cooked with flat rice flakes (ada), molten dark jaggery, and creamy coconut milk, garnished with coconut bits.",
        image:
          "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80",
        tags: ["Jaggery Based", "Vegan Friendly"],
      },
      {
        id: 112,
        title: "Palada Payasam",
        description:
          "A classic sweet pudding prepared by slow-reducing milk and rice flakes on a low flame for hours, creating a rich pinkish hue.",
        image:
          "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80",
        tags: ["Milk Based", "Sweet Accent"],
      },
    ],
  },
];

export const liveCateringStations = [
  {
    id: 201,
    title: "Gourmet Live Dosa Counter",
    description:
      "Our chefs prepare thin, paper-thin, or soft dosas on wide hot-plates right before guests. Standard offerings include Masala Dosa, Mysore Masala Dosa, Cheese Dosa, Onion Rava Dosa, and Ghee Roast.",
    features: [
      "Served fresh with 3 chutneys (coconut, tomato, mint) & piping hot Sambar",
      "Interactive cooking that creates an engaging event vibe",
      "Chef customization for ingredients & spice tolerance",
    ],
    image:
      "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 202,
    title: "Live Appam & Stew Counter",
    description:
      "A crowd-pleasing favorite. Guests watch the batter swirl in mini-wok Appam pans, rising into crispy-edged lace bowls with a soft, cloud-like center. Served instantly with hot vegetable or chicken stew.",
    features: [
      "Made-to-order appams",
      "Options for Sweet Egg Appam, Coconut Milk drizzle, or traditional stews",
      "Perfect addition to brunch events or high-end evening setups",
    ],
    image:
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 203,
    title: "Live Tandoor & Grill Station",
    description:
      "Smoky, fresh skewered appetizers cooked live in portable clay ovens. Features traditional malai chicken, spiced lamb kebabs, paneer tikka, and warm naan breads rolled and baked on-site.",
    features: [
      "Authentic charcoal smoke infusion",
      "Served with seasoned onions, mint-yogurt dip, and lemon wedges",
      "Ideal for outdoor lawns, patios, and spacious wedding receptions",
    ],
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
  },
];

export const premiumCateringPackages = [
  {
    id: 301,
    title: "The Royal Banana-Leaf Sadhya (Wedding Feast)",
    description:
      "Our signature offering. A fully traditional vegetarian banquet of 24+ items served in a specific sequence on real banana leaves. Hand-carried by uniformed servers under the guidance of our master chefs.",
    highlights: [
      "Complete setup with premium brass lamps and floral decor",
      "Traditional service protocols strictly observed",
      "Includes 3 varieties of hot Payasams and plantain chips",
    ],
    image:
      "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 302,
    title: "Modern Fusion Luxury Buffet",
    description:
      "For galas, corporate fundraisers, and upscale parties. A stunning gold-and-glass chafing dish buffet presentation combining traditional Kerala specialties with modern plating and international culinary techniques.",
    highlights: [
      "Exquisite customized menu design with appetizers, mains, and mocktail bars",
      "Uniformed food handlers and full table clearing services",
      "Premium floral and ambient candle decorations on food tables",
    ],
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 303,
    title: "Executive Corporate Banquet",
    description:
      "Tailored to high-end business summits, VIP client reviews, and annual general meetings. A sophisticated, efficient hot buffet or table-service structure focusing on refined dishes, clean flavors, and formal display.",
    highlights: [
      "Sleek presentation matching professional dress codes",
      "Silent, unobtrusive setup and teardown teams",
      "Extensive dietary options including vegan, nut-free, and gluten-free",
    ],
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80",
  },
];
