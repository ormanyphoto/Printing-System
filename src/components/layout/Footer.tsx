import { useTranslation } from "react-i18next";
import { useLocalizedField } from "@/hooks/useLocalizedField";

const Footer = () => {
  const { t } = useTranslation();
  const { lf } = useLocalizedField();

  return (
    <footer className="border-t border-border bg-secondary/50 py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div>
            <h3 className="font-display text-xl font-semibold text-foreground mb-2">{t("brand")}</h3>
            <p className="text-sm text-muted-foreground font-body max-w-xs">
              {t("footer.tagline")}
            </p>
          </div>
          <div className="flex gap-12">
            <div>
              <h4 className="font-body text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">{t("footer.products")}</h4>
              <ul className="space-y-2 text-sm text-foreground font-body">
                <li>{t("product.hdMetal")}</li>
                <li>{t("product.photoPaper")}</li>
                <li>{t("product.framed")}</li>
                <li>{t("product.canvas")}</li>
              </ul>
            </div>
            <div>
              <h4 className="font-body text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">{t("footer.support")}</h4>
              <ul className="space-y-2 text-sm text-foreground font-body">
                <li>{t("footer.contact")}</li>
                <li>{t("footer.faq")}</li>
                <li>{t("footer.shipping")}</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-border text-center text-xs text-muted-foreground font-body">
          {t("footer.rights", { year: new Date().getFullYear() })}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
