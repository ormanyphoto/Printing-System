import { Upload, Palette, Eye } from "lucide-react";
import { useTranslation } from "react-i18next";

const FeaturesSection = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: Upload,
      title: t("features.upload.title"),
      description: t("features.upload.desc"),
    },
    {
      icon: Palette,
      title: t("features.edit.title"),
      description: t("features.edit.desc"),
    },
    {
      icon: Eye,
      title: t("features.preview.title"),
      description: t("features.preview.desc"),
    },
  ];

  return (
    <section className="py-24 bg-secondary/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-light text-foreground">
            {t("features.title")}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center opacity-0 animate-fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="w-12 h-12 mx-auto mb-5 rounded-full bg-accent/10 flex items-center justify-center">
                <feature.icon className="w-5 h-5 text-accent" />
              </div>
              <h3 className="font-display text-xl font-medium text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
