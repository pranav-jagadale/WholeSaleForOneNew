"use client";

import React, { useState } from "react";
import { Trash2 } from "lucide-react";
import Header from "@/components/Header";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";

const CheckoutPage = () => {
  const { cart, removeFromCart, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "online">("cash");

  const [search, setSearch] = useState(""); // for Header

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discount = 100; // example discount
  const finalAmount = subtotal - discount;

  return (
    <div className="min-h-screen flex flex-col font-poppins bg-gray-50">
      <Header search={search} setSearch={setSearch} />
      <Navigation />

      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-normal mb-6 text-gray-800 text-center relative inline-block">
          Checkout
          <span className="absolute left-1/2 -bottom-1 w-24 h-1 bg-red-400 rounded-md -translate-x-1/2"></span>
        </h1>

        <p className="text-center text-gray-600 mb-10">
          Review your cart items and complete your purchase
        </p>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Cart Items */}
          <div className="flex-1 bg-white rounded-xl shadow p-5">
            <h2 className="font-semibold mb-4 text-gray-800">Order Items</h2>

            <div className="space-y-4">
              {cart.length > 0 ? (
                cart.map((item) => (
                  <div key={item.id} className="flex items-center justify-between border rounded-lg p-3">
                    <div className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="w-16 h-16 rounded-md object-cover" />
                      <div>
                        <h3 className="font-medium text-gray-800">{item.name}</h3>
                        <p className="text-sm text-gray-500">{item.category || item.type}</p>
                        <p className="font-semibold">
                          ₹{item.price.toFixed(2)} × {item.quantity} = ₹{(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                    <Trash2
                      className="text-gray-500 cursor-pointer hover:text-red-500"
                      onClick={() => removeFromCart(item.id)}
                    />
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-500 mt-4">Your cart is empty.</p>
              )}
            </div>

            {/* Price Summary */}
            {cart.length > 0 && (
              <div className="mt-6 border-t pt-4 text-right space-y-2">
                <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
                <p className="text-green-600">Discount Applied: -₹{discount.toFixed(2)}</p>
                <p className="font-bold text-lg">Final Amount: ₹{finalAmount.toFixed(2)}</p>
              </div>
            )}
          </div>

          {/* Payment Method */}
          <div className="w-full md:w-1/3 bg-white rounded-xl shadow p-5">
            <h2 className="font-semibold mb-4 text-gray-800">Payment Method</h2>

            <div className="space-y-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={paymentMethod === "cash"}
                  onChange={() => setPaymentMethod("cash")}
                />
                <span>Cash Payment</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={paymentMethod === "online"}
                  onChange={() => setPaymentMethod("online")}
                />
                <span>Online Payment</span>
              </label>
            </div>

            <Button className="w-full mt-5 bg-red-600 hover:bg-red-700 text-white font-bold">
              Pay ₹{finalAmount.toFixed(2)}
            </Button>

            <Button
              variant="secondary"
              className="w-full mt-3 bg-gray-800 hover:bg-gray-900 text-white"
              onClick={() => (window.location.href = "/products")}
            >
              ← Continue Shopping
            </Button>

            {cart.length > 0 && (
              <Button
                variant="destructive"
                className="w-full mt-3 bg-red-500 hover:bg-red-600 text-white"
                onClick={clearCart}
              >
                Clear Cart
              </Button>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CheckoutPage;
