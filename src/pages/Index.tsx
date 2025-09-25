"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Navigation from "@/components/Navigation";
import HeroSlider from "@/components/HeroSlider";
import FeatureHighlights from "@/components/FeatureHighlights";
import ProductGrid from "@/components/ProductGrid";
import CategorySection from "@/components/CategorySection";
import ReviewsSection from "@/components/ReviewsSection";
import SocialSection from "@/components/SocialSection";
import Footer from "@/components/Footer";

const Index = () => {
  const [search, setSearch] = useState(""); // <-- search state lifted
  const [selectedCategory, setSelectedCategory] = useState<string>();
  const [selectedPriceRange, setSelectedPriceRange] = useState<[number, number]>();
  const [inStockOnly, setInStockOnly] = useState(false);
  const [selectedDiscount, setSelectedDiscount] = useState<string>();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Pass search props to Header */}
      <Header search={search} setSearch={setSearch} />
      <Navigation />

      <main className="flex-1">
        <HeroSlider />
        <FeatureHighlights />

        {/* Hot Selling Items */}
        <ProductGrid
          title="Hot Selling Items"
          search={search}
          selectedCategory={selectedCategory}
          selectedPriceRange={selectedPriceRange}
          inStockOnly={inStockOnly}
          selectedDiscount={selectedDiscount}
        />

        <CategorySection />

        {/* All Products */}
        <ProductGrid
          title="Products"
          search={search}
          selectedCategory={selectedCategory}
          selectedPriceRange={selectedPriceRange}
          inStockOnly={inStockOnly}
          selectedDiscount={selectedDiscount}
        />

        <ReviewsSection />
        <SocialSection />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
