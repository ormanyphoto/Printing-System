import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";

const Header = () => {
  const { t, i18n } = useTranslation();
  const isHe = i18n.language === "he";

  const toggleLang = () => {
    const newLang = isHe ? "en" : "he";
    i18n.changeLanguage(newLang);
    document.documentElement.dir = newLang === "he" ? "rtl" : "ltr";
    document.documentElement.lang = newLang;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="font-display text-2xl font-semibold tracking-wide text-foreground">
          {t("brand")}
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="font-body text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors">
            {t("nav.products")}
          </Link>
          <Link to="/order" className="font-body text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors">
            {t("nav.order")}
          </Link>
          <Link to="/my-orders" className="font-body text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors">
            {t("nav.myOrders")}
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground font-body">₪ ILS</span>
          <Button variant="ghost" size="sm" className="font-body text-xs" onClick={toggleLang}>
            {t("lang.switch")}
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
