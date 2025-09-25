"use client";

import { useState } from "react";
import { ShoppingCart, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  isHot?: boolean;
  category?: string;
  inStock?: boolean;
  discount?: string;
  description?: string;
}

interface ProductGridProps {
  title?: string;
  products?: Product[];
  search?: string;
  selectedCategory?: string;
  selectedPriceRange?: [number, number];
  inStockOnly?: boolean;
  selectedDiscount?: string;
}

const defaultProducts: Product[] = [
  { 
    id: 1, 
    name: "Mop Set", 
    price: 150, 
    image: product1, 
    category: "Cleaning Items", 
    inStock: true, 
    discount: "On Sale",
    description: "A durable and efficient mop set designed for hassle-free cleaning."
  },
  { 
    id: 2, 
    name: "Organizer Box", 
    price: 350, 
    image: product2, 
    category: "Unique Finds", 
    inStock: false, 
    discount: "Wholesale Special",
    description: "Spacious organizer box to keep your essentials neatly arranged."
  },
  { 
    id: 3, 
    name: "Soap Dispenser", 
    price: 550, 
    image: product3, 
    category: "Cleaning Items", 
    inStock: true, 
    discount: "Combo Packs",
    description: "Automatic soap dispenser with sleek design for modern homes."
  },
  { 
    id: 4, 
    name: "Seasonal Basket", 
    price: 1200, 
    image: product4, 
    category: "Seasonal Items", 
    inStock: true,
    description: "Beautiful seasonal basket, perfect for festive occasions."
  },
];

const ProductGrid = ({
  title = "Hot Selling Items",
  products = defaultProducts,
  search = "",
  selectedCategory = "All Categories",
  selectedPriceRange = [0, Infinity],
  inStockOnly = false,
  selectedDiscount = "All Discount",
}: ProductGridProps) => {
  const { addToCart } = useCart();
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const [hoveredProductId, setHoveredProductId] = useState<number | null>(null);

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All Categories" || !selectedCategory
        ? true
        : p.category === selectedCategory;

    const matchesPrice =
      !selectedPriceRange || (selectedPriceRange[0] === 0 && selectedPriceRange[1] === Infinity)
        ? true
        : p.price >= selectedPriceRange[0] && p.price <= selectedPriceRange[1];

    const matchesStock = inStockOnly ? p.inStock : true;

    const matchesDiscount =
      selectedDiscount === "All Discount" || !selectedDiscount
        ? true
        : p.discount === selectedDiscount;

    return matchesSearch && matchesCategory && matchesPrice && matchesStock && matchesDiscount;
  });

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-1xl font-normal font-poppins mb-2 text-black inline-block border-b-2">
            {title}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => {
              const isInWishlist = wishlist.some((item) => item.id === product.id);
              const isHovered = hoveredProductId === product.id;

              return (
                <Card
                  key={product.id}
                  className="group border-border overflow-hidden relative hover:shadow-xl transition-all duration-300 cursor-pointer"
                  onMouseEnter={() => setHoveredProductId(product.id)}
                  onMouseLeave={() => setHoveredProductId(null)}
                >
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden">
                      {product.isHot && (
                        <span className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs font-normal px-2 py-1 rounded-full z-10">
                          HOT
                        </span>
                      )}

                      <img
                        src={product.image}
                        alt={product.name}
                        className={`w-full h-48 object-cover transition-transform duration-500 ${
                          isHovered ? "scale-110" : ""
                        }`}
                      />

                      {isHovered && product.description && (
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/40 text-white p-4 flex flex-col justify-between transition-all duration-300">
                          <div>
                            <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                            <p className="text-sm mb-4 line-clamp-3">{product.description}</p>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              className="flex-1 bg-accent hover:bg-accent-hover text-accent-foreground font-normal"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                addToCart(product);
                              }}
                            >
                              <ShoppingCart className="h-4 w-4 mr-2" />
                              Add to Cart
                            </Button>

                            <Button
                              variant="ghost"
                              size="sm"
                              className={`flex-1 ${isInWishlist ? "text-red-500" : "text-white"}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                isInWishlist
                                  ? removeFromWishlist(product.id)
                                  : addToWishlist(product);
                              }}
                            >
                              <Heart className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="p-4 flex items-center justify-between">
                      <span className="text-2xl font-normal text-primary">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>

                    <div className="px-4 pb-4">
                      <Button
                        className="w-full bg-accent hover:bg-accent-hover text-accent-foreground font-normal"
                        size="sm"
                        onClick={() => addToCart(product)}
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Add to Cart
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          ) : (
            <p className="col-span-4 text-center text-muted-foreground">No products found.</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
