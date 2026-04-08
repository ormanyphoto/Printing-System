import { useTranslation } from "react-i18next";
import ProductCard from "./ProductCard";
import productHdMetal from "@/assets/product-hd-metal.jpg";
import productPhotoPaper from "@/assets/product-photo-paper.jpg";
import productFramed from "@/assets/product-framed.jpg";
import productCanvas from "@/assets/product-canvas.jpg";
import productDibond from "@/assets/product-dibond.jpg";
import productPlexiglass from "@/assets/product-plexiglass.jpg";
import productWoodPrint from "@/assets/product-wood-print.jpg";

const ProductGrid = () => {
  const { t } = useTranslation();

  const products = [
    {
      name: t("product.hdMetal"),
      description: t("product.hdMetal.desc"),
      slug: "hd-metal",
      image: productHdMetal,
      startingPrice: "₪188",
    },
    {
      name: t("product.photoPaper"),
      description: t("product.photoPaper.desc"),
      slug: "photo-paper",
      image: productPhotoPaper,
      startingPrice: "₪50",
    },
    {
      name: t("product.framed"),
      description: t("product.framed.desc"),
      slug: "framed",
      image: productFramed,
      startingPrice: "₪80",
    },
    {
      name: t("product.canvas"),
      description: t("product.canvas.desc"),
      slug: "canvas",
      image: productCanvas,
      startingPrice: "₪63",
    },
    {
      name: t("product.dibond"),
      description: t("product.dibond.desc"),
      slug: "dibond",
      image: productDibond,
      startingPrice: "₪88",
    },
    {
      name: t("product.plexiglass"),
      description: t("product.plexiglass.desc"),
      slug: "plexiglass",
      image: productPlexiglass,
      startingPrice: "₪100",
    },
    {
      name: t("product.woodPrint"),
      description: t("product.woodPrint.desc"),
      slug: "wood-print",
      image: productWoodPrint,
      startingPrice: "₪120",
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-accent mb-4 font-semibold">
            {t("grid.tagline")}
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-foreground">
            {t("grid.title")}
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {products.map((product, index) => (
            <ProductCard key={product.slug} {...product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
