"use client";

import { useState } from "react";
import { Users, Target, Award, Heart, Shield, Truck, Tag } from "lucide-react";
import Header from "@/components/Header";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const About = () => {
  const [search, setSearch] = useState("");

  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description:
        "To provide the best wholesale deals and make quality products accessible to businesses of all sizes.",
    },
    {
      icon: Heart,
      title: "Customer First",
      description:
        "We prioritize customer satisfaction with secure payments, fast shipping, and excellent support.",
    },
    {
      icon: Award,
      title: "Quality Guaranteed",
      description:
        "All our products undergo strict quality checks to ensure you get the best value for your money.",
    },
    {
      icon: Users,
      title: "Community Driven",
      description:
        "We build lasting relationships with our customers and suppliers to create a thriving wholesale ecosystem.",
    },
  ];

  const badges = [
    { icon: Shield, title: "Secure Payments" },
    { icon: Truck, title: "Fast Delivery" },
    { icon: Tag, title: "Wholesale Rates" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-poppins bg-gray-50">
      {/* Pass search state to Header */}
      <Header search={search} setSearch={setSearch} />
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-white text-center">
  <div className="container mx-auto px-4">
    <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-800">
      Wholesale Prices, For Everyone
    </h1>
    <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-6 text-gray-700">
      From cleaning essentials to unique finds, we source quality products at wholesale rates—even if you buy just one.
    </p>
    <img
      src="src\pages\c.jpg"
      alt="Wholesale shopping"
      className="mx-auto h-200 w-0 md:w-96"
    />
  </div>
</section>


        {/* Mission Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
                Why Wholesale for One?
              </h2>
              <p className="text-gray-700 text-lg">
                We believe wholesale shouldn’t only be for big buyers. At Wholesale for One, we bring wholesale rates to everyday customers without requiring bulk purchases.
              </p>
            </div>
            <div className="flex justify-center md:justify-end">
              <img
                src="src\pages\l.jpg"
                alt="Happy customer"
                className="w-200 h-200 md:w-80"
              />
            </div>
          </div>
        </section>

        {/* Values Section */}
       {/* Values Section */}
<section className="py-16 bg-gray-100">
  <div className="container mx-auto px-4">
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
        Our Values
      </h2>
      <p className="text-gray-700 text-lg max-w-2xl mx-auto">
        The principles that guide everything we do
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
      {values.map((value, index) => (
        <div key={index} className="flex flex-col items-center">
          {/* Icon with black border and red icon inside */}
          <div className="flex items-center justify-center w-20 h-20 border-2 border-black rounded-full mb-4">
            <value.icon className="h-10 w-10 text-red-500" />
          </div>
          {/* Title and Description */}
          <h3 className="text-xl font-semibold mb-2 text-gray-800">
            {value.title}
          </h3>
          <p className="text-gray-700 text-center">{value.description}</p>
        </div>
      ))}
    </div>
  </div>
</section>


        {/* Badges / Trust Section */}
       <section className="py-12 bg-white">
  <div className="container mx-auto px-4 text-center">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {badges.map((badge, idx) => (
        <div key={idx} className="flex flex-col items-center">
          {/* Icon with black border and red icon inside */}
          <div className="flex items-center justify-center w-20 h-20 border-2 border-black rounded-full mb-4">
            <badge.icon className="h-10 w-10 text-red-500" />
          </div>
          {/* Title */}
          <h4 className="text-lg font-semibold text-gray-800">
            {badge.title}
          </h4>
        </div>
      ))}
    </div>
  </div>
</section>


        {/* Stats Section */}
      <section className="py-16 bg-gray-50">
  <div className="container mx-auto px-4">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
      
      <div className="flex flex-col items-center">
        <div className="flex items-center justify-center w-32 h-20 bg-black mb-4">
          <span className="text-3xl md:text-4xl font-bold text-white">10K+</span>
        </div>
        <div className="text-lg font-semibold text-gray-800">Happy Customers</div>
      </div>

      <div className="flex flex-col items-center">
        <div className="flex items-center justify-center w-32 h-20 bg-black mb-4">
          <span className="text-3xl md:text-4xl font-bold text-white">50K+</span>
        </div>
        <div className="text-lg font-semibold text-gray-800">Products Sold</div>
      </div>

      <div className="flex flex-col items-center">
        <div className="flex items-center justify-center w-32 h-20 bg-black mb-4">
          <span className="text-3xl md:text-4xl font-bold text-white">99.9%</span>
        </div>
        <div className="text-lg font-semibold text-gray-800">Customer Satisfaction</div>
      </div>

    </div>
  </div>
</section>



        {/* CTA Section */}
      <section className="py-16 bg-white text-center">
  <h2 className="text-3xl md:text-4xl font-bold mb-6 text-red-600/90 drop-shadow-md">
    Start Shopping Today!
  </h2>
  <p className="text-lg mb-8 max-w-2xl mx-auto text-red-500/80 drop-shadow-sm">
    Discover unbeatable wholesale prices without bulk orders. Your favorite products are just a click away.
  </p>
  <Button
    className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-4 rounded-md shadow-md transition-all"
    onClick={() => (window.location.href = "/products")}
  >
    Start Shopping Now
  </Button>
</section>


      </main>

      <Footer />
    </div>
  );
};

export default About;
