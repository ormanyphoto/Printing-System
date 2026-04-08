import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/30" />
      <div className="relative z-10 container mx-auto px-6">
        <div className="max-w-2xl animate-fade-in">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-accent mb-6 font-semibold">
            {t("hero.tagline")}
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-light leading-[1.1] text-foreground mb-6">
            {t("hero.title")}{" "}
            <span className="italic font-light">{t("hero.titleItalic")}</span>
          </h1>
          <p className="font-body text-lg text-muted-foreground mb-10 max-w-md leading-relaxed">
            {t("hero.description")}
          </p>
          <Link to="/order">
            <Button variant="default" size="lg" className="font-body text-sm tracking-wider uppercase px-10 py-6 rounded-none">
              {t("hero.cta")}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
