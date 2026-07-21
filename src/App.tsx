import { useEffect, useState } from "react";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { Home } from "./pages/Home";
import { ComboMenu } from "./pages/ComboMenu";
import { Menu } from "./pages/MenuNew";

type MenuView = "regular" | "snacks" | "catering" | "premium" | "combo";

type MenuSection = string | undefined;

function App() {
  const [activePage, setActivePage] = useState<"home" | "menu" | "combo">("home");
  const [menuView, setMenuView] = useState<MenuView>("regular");
  const [menuSection, setMenuSection] = useState<MenuSection>(undefined);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");

      if (hash.startsWith("menu")) {
        setActivePage("menu");
        if (hash === "menu-snacks") setMenuView("snacks");
        else if (hash === "menu-catering") setMenuView("catering");
        else if (hash === "menu-premium") setMenuView("premium");
        else if (hash === "menu-combo") setMenuView("combo");
        else setMenuView("regular");
      } else if (hash === "combo-menu") {
        setActivePage("combo");
        setMenuView("combo");
      } else {
        setActivePage("home");
      }
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const changePage = (
    page: "home" | "menu" | "combo",
    view: MenuView = "regular",
    section?: MenuSection,
  ) => {
    setActivePage(page);
    if (page === "menu") {
      setMenuView(view);
      setMenuSection(section);
      window.location.hash =
        view === "regular"
          ? `menu${section ? `-${section}` : ""}`
          : view === "combo"
            ? "menu-combo"
            : `menu-${view}`;
    } else if (page === "combo") {
      setMenuView("combo");
      setMenuSection(undefined);
      window.location.hash = "combo-menu";
    } else {
      setMenuSection(undefined);
      window.location.hash = "";
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-palm-cream text-palm-dark selection:bg-palm-green/20 selection:text-palm-green overflow-x-hidden">
      {/* Premium Sticky Navigation */}
      <Navbar
        activePage={activePage}
        activeMenuView={menuView}
        setActivePage={changePage}
      />

      {/* Main Page Content */}
      <main className="flex-grow">
        {activePage === "home" ? (
          <Home setActivePage={changePage} />
        ) : activePage === "combo" ? (
          <ComboMenu />
        ) : (
          <Menu activeView={menuView} selectedSection={menuSection} />
        )}
      </main>

      {/* Premium Event Footer */}
      <Footer setActivePage={changePage} />
    </div>
  );
}

export default App;
