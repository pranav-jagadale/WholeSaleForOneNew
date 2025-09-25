"use client";

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Search,
  Mic,
  Heart,
  ShoppingCart,
  Mail,
  Phone,
  Facebook,
  Instagram,
  Twitter,
  Menu,
  X,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

interface HeaderProps {
  search: string;
  setSearch: (value: string) => void;
}

const Header = ({ search, setSearch }: HeaderProps) => {
  const navigate = useNavigate();
  const { cart } = useCart();
  const { wishlist } = useWishlist();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Voice search
  const handleVoiceSearch = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Your browser does not support voice search.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.start();

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSearch(transcript);
    };
  };

  const topBarData = [
    { icon: <Phone className="h-4 w-4 mr-1 text-red-500" />, text: "+91 96386 66602" },
    { icon: <Mail className="h-4 w-4 mr-1 text-red-500" />, text: "care@deodap.com" },
    { icon: <Facebook className="h-4 w-4 mr-1 text-red-500" />, text: "Facebook" },
    { icon: <Instagram className="h-4 w-4 mr-1 text-red-500" />, text: "Instagram" },
    { icon: <Twitter className="h-4 w-4 mr-1 text-red-500" />, text: "Twitter" },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="w-full bg-white text-black text-xs sm:text-sm flex flex-wrap justify-center items-center gap-3 sm:space-x-6 px-2 sm:px-4 py-2 font-medium fixed top-0 z-50">
        {topBarData.map((item, index) => (
          <div key={index} className="flex items-center">
            {item.icon}
            <span>{item.text}</span>
          </div>
        ))}
      </div>

      {/* Header */}
      <header
        className="text-white shadow-sm font-poppins fixed top-[48px] sm:top-[36px] w-full z-40"
        style={{ backgroundColor: "#020515" }}
      >
        <div className="container mx-auto px-2 sm:px-4 py-3 sm:py-4 flex items-center justify-between">
          {/* Mobile Menu Button */}
          <button
            className="sm:hidden"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6 text-white hover:text-red-500" />
          </button>

          {/* Logo */}
          <div
            className="flex-shrink-0 cursor-pointer"
            onClick={() => navigate("/")}
          >
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold hover:text-red-500">
              WholeSaleForOne
            </h1>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden sm:flex flex-1 max-w-2xl mx-4 sm:mx-8">
            <div className="relative flex items-center w-full">
              <Input
                type="search"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pr-16 pl-4 py-2 sm:py-3 rounded border border-gray-300 focus:ring-0 focus:outline-none text-black"
              />
              <button
                onClick={handleVoiceSearch}
                aria-label="Voice search"
                className="absolute right-10 top-1/2 -translate-y-1/2"
              >
                <Mic className="h-5 w-5 text-black hover:text-red-500" />
              </button>
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-black cursor-pointer hover:text-red-500" />
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            <button className="sm:hidden" aria-label="Search">
              <Search className="h-5 w-5 text-white hover:text-red-500 cursor-pointer" />
            </button>

            <Link to="/wishlist" className="relative" aria-label="Wishlist">
              <Heart className="h-5 w-5 sm:h-6 sm:w-6 text-white hover:text-red-500 cursor-pointer" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-4 w-4 sm:h-5 sm:w-5 flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link to="/checkout" className="relative" aria-label="Cart">
              <ShoppingCart className="h-5 w-5 sm:h-6 sm:w-6 text-white hover:text-red-500 cursor-pointer" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-4 w-4 sm:h-5 sm:w-5 flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Spacer */}
      <div className="pt-[120px] sm:pt-[92px]"></div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex">
          <div className="bg-white w-64 h-full p-4 shadow-lg relative">
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-4 right-4"
              aria-label="Close menu"
            >
              <X className="h-6 w-6 text-black" />
            </button>

            {/* Search in Drawer */}
            <div className="mt-8 mb-4">
              <div className="relative flex items-center">
                <Input
                  type="search"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pr-10 pl-4 py-2 rounded border border-gray-300 text-black"
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-600" />
              </div>
            </div>

            <nav className="flex flex-col space-y-4 mt-6">
              <Link to="/" className="text-black hover:text-red-500 font-medium" onClick={() => setMobileMenuOpen(false)}>Home</Link>
              <Link to="/wishlist" className="text-black hover:text-red-500 font-medium" onClick={() => setMobileMenuOpen(false)}>Wishlist</Link>
              <Link to="/checkout" className="text-black hover:text-red-500 font-medium" onClick={() => setMobileMenuOpen(false)}>Cart</Link>
              <Link to="/about" className="text-black hover:text-red-500 font-medium" onClick={() => setMobileMenuOpen(false)}>About Us</Link>
              <Link to="/contact" className="text-black hover:text-red-500 font-medium" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
            </nav>
          </div>

          <div className="flex-1" onClick={() => setMobileMenuOpen(false)}></div>
        </div>
      )}
    </>
  );
};

export default Header;
