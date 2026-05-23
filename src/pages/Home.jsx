import { useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SearchActions from "../components/SearchActions";
import QuickActions from "../components/QuickActions";
import CategoryGrid from "../components/CategoryGrid";
import FeaturedProducts from "../components/FeaturedProducts";
import WhyChooseUs from "../components/WhyChooseUs";
import HowItWorks from "../components/HowItWorks";
import Testimonials from "../components/Testimonials";
import PharmacistSupport from "../components/PharmacistSupport";
import BlogPreview from "../components/BlogPreview";
import Footer from "../components/Footer";

const products = [
  {
    id: 1,
    name: "Paracetamol 500mg",
    brand: "MediCare",
    price: 4.99,
    category: "Pain Relief",
  },
  {
    id: 2,
    name: "Vitamin C Tablets",
    brand: "NutraLife",
    price: 9.49,
    category: "Vitamins",
  },
  {
    id: 3,
    name: "Cough Syrup",
    brand: "ReliefCare",
    price: 7.99,
    category: "Cold & Flu",
  },
  {
    id: 4,
    name: "BP Monitor",
    brand: "HealthPro",
    price: 29.99,
    category: "Medical Devices",
  },
  {
    id: 5,
    name: "Baby Lotion",
    brand: "CareKids",
    price: 5.99,
    category: "Baby Care",
  },
  {
    id: 6,
    name: "Face Wash",
    brand: "SkinGlow",
    price: 8.99,
    category: "Skincare",
  },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [featured, setFeatured] = useState(products);

  const filteredFeatured = useMemo(() => {
    const q = search.toLowerCase();
    return featured.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [search, featured]);

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <SearchActions
        search={search}
        setSearch={setSearch}
        onShowAll={() => setFeatured(products)}
      />
      <QuickActions />
      <CategoryGrid
        onCategorySelect={(cat) =>
          setFeatured(
            cat === "All"
              ? products
              : products.filter((p) => p.category === cat)
          )
        }
      />
      <FeaturedProducts products={filteredFeatured} />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <PharmacistSupport />
      <BlogPreview />
      <Footer />
    </main>
  );
}
