"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext"; // ✅ use context

const WishlistPage = () => {
  const [search, setSearch] = useState("");
  const { wishlist, removeFromWishlist, clearWishlist } = useWishlist(); // ✅ context

  return (
    <div className="min-h-screen flex flex-col font-poppins bg-gray-50">
      <Header search={search} setSearch={setSearch} />
      <Navigation />

      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Page Title */}
        <h1 className="text-1xl md:text-3xl font-normal mb-6 text-center text-gray-800">
          My Wishlist
          <span className="block w-32 h-1 bg-red-400 rounded-md mx-auto mt-2"></span>
        </h1>

        {/* Empty state */}
        {wishlist.length === 0 ? (
          <p className="text-center text-gray-500 mt-10">
            Your wishlist is empty. Start adding your favorite products!
          </p>
        ) : (
          <>
            {/* Clear Wishlist Button */}
            <div className="flex justify-end mb-6">
              <Button
                variant="destructive"
                onClick={clearWishlist}
                className="flex items-center gap-2"
              >
                <Trash2 className="h-4 w-4" />
                Clear Wishlist
              </Button>
            </div>

            {/* Wishlist Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {wishlist.map((product) => (
                <div
                  key={product.id}
                  className="bg-white border rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col"
                >
                  {/* Product image */}
                  <div className="relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                  </div>

                  {/* Product details */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <h3 className="font-semibold text-gray-800 text-lg mb-2 line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-red-600 font-bold text-xl mb-4">
                      ₹{product.price}
                    </p>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Button
                        variant="destructive"
                        className="flex-1 flex items-center justify-center gap-2"
                        onClick={() => removeFromWishlist(product.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                        Remove
                      </Button>
                      <Button
                        variant="secondary"
                        className="flex-1"
                        onClick={() => (window.location.href = "/checkout")}
                      >
                        Buy Now
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default WishlistPage;
