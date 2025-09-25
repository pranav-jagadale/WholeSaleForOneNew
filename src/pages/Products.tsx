"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ProductGrid from "@/components/ProductGrid";

const Products = () => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();
  const [selectedPriceRange, setSelectedPriceRange] = useState<[number, number] | undefined>();
  const [inStockOnly, setInStockOnly] = useState(false);
  const [selectedDiscount, setSelectedDiscount] = useState<string | undefined>();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header with search */}
      <Header search={search} setSearch={setSearch} />

      {/* Navigation bar */}
      <Navigation />

      <main className="flex-1">
        {/* Page Title */}
        <div className="py-8 bg-muted text-center">
          <h1 className="text-4xl font-normal gradient-text">All Products</h1>
          <p className="text-muted-foreground mt-1 text-lg">
            Browse our complete collection of wholesale products
          </p>
        </div>

        {/* Filters Section */}
        <div className="container mx-auto px-4 flex flex-wrap justify-center gap-4 mb-8">
          {/* Category Filter */}
          <label className="sr-only" htmlFor="category-select">Category</label>
          <select
            id="category-select"
            className="border p-2 rounded"
            onChange={(e) => setSelectedCategory(e.target.value)}
            value={selectedCategory}
          >
            <option value="">All Categories</option>
            <option value="Cleaning Items">Cleaning Items</option>
            <option value="Unique Finds">Unique Finds</option>
            <option value="Seasonal Items">Seasonal Items</option>
          </select>

          {/* Price Filter */}
          <label className="sr-only" htmlFor="price-select">Price Range</label>
          <select
            id="price-select"
            className="border p-2 rounded"
            onChange={(e) => {
              const val = e.target.value;
              if (val === "under200") setSelectedPriceRange([0, 200]);
              else if (val === "200-500") setSelectedPriceRange([200, 500]);
              else if (val === "500-1000") setSelectedPriceRange([500, 1000]);
              else if (val === "above1000") setSelectedPriceRange([1000, 100000]);
              else setSelectedPriceRange(undefined);
            }}
            value={selectedPriceRange ? `${selectedPriceRange[0]}-${selectedPriceRange[1]}` : ""}
          >
            <option value="">All Prices</option>
            <option value="under200">Under ₹200</option>
            <option value="200-500">₹200 – ₹500</option>
            <option value="500-1000">₹500 – ₹1000</option>
            <option value="above1000">Above ₹1000</option>
          </select>

          {/* In Stock Filter */}
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
            />
            In Stock Only
          </label>

          {/* Discount Filter */}
          <label className="sr-only" htmlFor="discount-select">Discount</label>
          <select
            id="discount-select"
            className="border p-2 rounded"
            onChange={(e) => setSelectedDiscount(e.target.value)}
            value={selectedDiscount}
          >
            <option value="">All Discounts</option>
            <option value="On Sale">On Sale</option>
            <option value="Wholesale Special">Wholesale Special</option>
            <option value="Combo Packs">Combo Packs</option>
          </select>
        </div>

        {/* Product Grid */}
        <ProductGrid
          title="Shop More, Save More – Don’t Miss Our Exclusive Deals!"
          search={search}
          selectedCategory={selectedCategory}
          selectedPriceRange={selectedPriceRange}
          inStockOnly={inStockOnly}
          selectedDiscount={selectedDiscount}
        />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Products;
