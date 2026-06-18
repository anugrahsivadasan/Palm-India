import React from "react";
import { CorporateCatering } from "../components/CorporateCatering";
import { FinalCTA } from "../components/FinalCTA";
import { HeroSlider } from "../components/HeroSlider";
import { Reviews } from "../components/Reviews";
import { SignatureDishes } from "../components/SignatureDishes";
import { WhyChooseUs } from "../components/WhyChooseUs";

type MenuView = "regular" | "snacks" | "catering" | "premium";

interface HomeProps {
  setActivePage: (
    page: "home" | "menu",
    view?: MenuView,
    section?: string,
  ) => void;
}

const menuCategories = [
  {
    label: "Tiffins",
    section: "welcome-drinks",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Soups",
    section: "soups",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Appetizers",
    section: "appetizers",
    image:
      "https://t3.ftcdn.net/jpg/02/89/02/48/360_F_289024892_utIL40wIfloRieYmwDR8Ta5aLoaqL6v6.jpg",
  },
  {
    label: "Curries",
    section: "curries",
    image:
      "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Seafood",
    section: "seafood",
    image:
      "https://img.magnific.com/free-photo/seafood-plate-with-shrimps-mussels-lobsters-served-with-lemon_140725-8798.jpg",
  },
  {
    label: "Rice",
    section: "rice",
    image:
      "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Biryanis",
    section: "biryanis",
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Snacks",
    section: "snacks",
    image:
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Breads",
    section: "breads",
    image:
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Desserts",
    section: "desserts",
    image:
      "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Drinks",
    section: "drinks",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn70SCIYzuKGs4JNKwxO9BrgW2PxqP9JIgCA&s",
  },
  {
    label: "Chinese",
    section: "chinese",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRENObUg2Gh7m9d-IIsM3FUVgOh3HcY_ly7AQ&s",
  },
  {
    label: "Chaat",
    section: "chaat",
    image:
      "https://static.vecteezy.com/system/resources/previews/071/246/778/non_2x/close-up-of-delicious-samosa-chaat-a-popular-indian-street-food-dish-photo.jpg",
  },
  {
    label: "Tandoori & Kebab",
    section: "tandoori-kebab",
    image:
      "https://i.pinimg.com/736x/b1/e6/ae/b1e6ae89ae2c3b209ca867ff8de3c3dd.jpg",
  },
  {
    label: "Weekend Special",
    section: "weekend-special",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80",
  },
];

// const snacksCategories = [
//   {
//     label: "Beef Unnakaya",
//     image:
//       "https://images.unsplash.com/photo-1523986371872-9d3ba2e2f8c5?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     label: "Uzhunnu Vada",
//     image:
//       "https://images.unsplash.com/photo-1600181951320-dcd6ec8cf03f?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     label: "Pazham Pori",
//     image:
//       "https://images.unsplash.com/photo-1540403224089-6c7b344f9040?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     label: "Chicken Cutlet",
//     image:
//       "https://images.unsplash.com/photo-1612874748907-33ebbcb0aea8?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     label: "Beef Cutlet",
//     image:
//       "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     label: "Chicken 65",
//     image:
//       "https://images.unsplash.com/photo-1605475390505-55eb5041f64d?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     label: "Chilli Chicken",
//     image:
//       "https://images.unsplash.com/photo-1608752937580-6119b482f0b0?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     label: "Beef Fry",
//     image:
//       "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=900&q=80",
//   },
// ];

// const cateringCategories = [
//   {
//     label: "Welcome Drinks",
//     section: "catering-welcome-drinks",
//     image:
//       "https://images.unsplash.com/photo-1510626176961-4b5e4dfe8ae0?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     label: "Appetizers",
//     section: "catering-appetizers",
//     image:
//       "https://images.unsplash.com/photo-1598514982833-5087d30c78c5?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     label: "Curries",
//     section: "catering-curries",
//     image:
//       "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     label: "Desserts",
//     section: "catering-desserts",
//     image:
//       "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=900&q=80",
//   },
// ];

// const premiumCategories = [
//   {
//     label: "Wedding Feast",
//     description: "Ceremonial service with premium dishes",
//     image:
//       "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     label: "Corporate Event Package",
//     description: "Premium banquet for client receptions",
//     image:
//       "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     label: "Grand Kerala Sadya",
//     description: "Traditional vegetarian feast experience",
//     image:
//       "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     label: "Executive Dining Package",
//     description: "Refined plated service & upscale selection",
//     image:
//       "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80",
//   },
// ];

// const getMenuSectionContent = (view: MenuView) => {
//   switch (view) {
//     case "snacks":
//       return {
//         title: "Our Snack Selection",
//         subtitle: "Crispy bites and sweet treats perfect for any occasion",
//         categories: snacksCategories,
//         defaultView: "snacks" as MenuView,
//       };
//     case "catering":
//       return {
//         title: "Catering Packages",
//         subtitle: "Premium catering solutions for your special events",
//         categories: cateringCategories,
//         defaultView: "catering" as MenuView,
//       };
//     case "premium":
//       return {
//         title: "Premium Catering Experiences",
//         subtitle: "Luxury dining for weddings and VIP celebrations",
//         categories: premiumCategories,
//         defaultView: "premium" as MenuView,
//       };
//     default:
//       return {
//         title: "Browse menu categories at a glance",
//         subtitle:
//           "Designed for easy browsing by older guests, with large image tiles and clear category names.",
//         categories: menuCategories,
//         defaultView: "regular" as MenuView,
//       };
//   }
// };
export const Home: React.FC<HomeProps> = ({
  setActivePage,
}) =>{
const sectionContent = {
  title: "Explore Our Menu",
  subtitle:
    "Designed for easy browsing with large food images and clear category names.",
  categories: menuCategories,
};
  return (
    <div>
      {/* HERO STICKY */}
      <section className="sticky top-0 h-screen z-0">
        <HeroSlider setActivePage={setActivePage} />
      </section>

      {/* CONTENT LAYER */}
      <div className="relative z-10 bg-palm-cream rounded-t-[40px] shadow-[0_-20px_50px_rgba(0,0,0,0.08)]">
        <SignatureDishes setActivePage={setActivePage} />

       

       <section className="py-20 px-4 sm:px-6 lg:px-8">
  <div className="max-w-7xl mx-auto">
    <div className="mb-12 text-center">
      <p className="text-sm uppercase tracking-[0.36em] text-palm-orange font-semibold">
        Palm India Menu
      </p>

      <h2 className="mt-4 text-4xl md:text-5xl font-semibold text-palm-dark">
        Explore Our Culinary Collection
      </h2>

      <p className="mt-4 max-w-3xl mx-auto text-base leading-8 text-palm-dark/70">
        Discover our South Indian, North Indian, and Indo-Chinese specialties
        through beautifully curated menu categories.
      </p>
    </div>

    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {menuCategories.map((category, idx) => (
        <button
          key={idx}
          onClick={() =>
            setActivePage("menu", "regular", category.section)
          }
          className="group relative overflow-hidden rounded-2xl"
        >
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src={category.image}
              alt={category.label}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>

          <div className="absolute inset-0 bg-black/35 group-hover:bg-black/45 transition-all duration-300" />

          <div className="absolute inset-0 flex items-end justify-center p-5">
            <h3 className="text-white text-xl md:text-2xl font-semibold text-center">
              {category.label}
            </h3>
          </div>
        </button>
      ))}
    </div>
  </div>
</section>


         {/* <CorporateCatering />

        <WhyChooseUs /> */}

        <Reviews />

        <FinalCTA />
      </div>
    </div>
  );
};
