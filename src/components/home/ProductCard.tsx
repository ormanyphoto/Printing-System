import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

interface ProductCardProps {
  name: string;
  description: string;
  slug: string;
  image: string;
  startingPrice: string;
  index: number;
}

const ProductCard = ({ name, description, slug, image, startingPrice, index }: ProductCardProps) => {
  const { t } = useTranslation();

  return (
    <Link
      to={`/order?product=${slug}`}
      className="group block opacity-0 animate-fade-in"
      style={{ animationDelay: `${index * 100 + 200}ms` }}
    >
      <div className="aspect-square overflow-hidden bg-secondary mb-4">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <h3 className="font-display text-xl font-medium text-foreground group-hover:text-accent transition-colors">
        {name}
      </h3>
      <p className="font-body text-sm text-muted-foreground mt-1 line-clamp-2">
        {description}
      </p>
      <p className="font-body text-xs text-accent mt-2 font-medium uppercase tracking-wider">
        {t("grid.from", { price: startingPrice })}
      </p>
    </Link>
  );
};

export default ProductCard;
