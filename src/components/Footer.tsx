import React from "react";
import Marquee from "react-fast-marquee";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const policies = [
    { name: "Privacy Policy", path: "/privacy" },
    { name: "Terms & Conditions", path: "/terms" },
    { name: "Return Policy", path: "/returns" },
    { name: "Shipping Info", path: "/shipping" },
  ];

  const socialMedia = [
    { name: "Instagram", icon: Instagram, link: "#" },
    { name: "Facebook", icon: Facebook, link: "#" },
    { name: "Twitter", icon: Twitter, link: "#" },
    { name: "YouTube", icon: Youtube, link: "#" },
  ];

  return (
    <footer className="bg-gray-900 text-white font-poppins">
     


      {/* Footer Main */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-semibold mb-4 text-white border-b-2 border-white-100 inline-block pb-1">
              WholeSaleForOne
            </h3>
            <p className="text-gray-400 mb-4">
              Your trusted partner for wholesale deals. Best prices, secure
              payments, and smooth checkout guaranteed.
            </p>
            <div className="flex space-x-3 mt-2">
              {socialMedia.map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center rounded-full border border-white hover:border-red-500 transition-colors"
                >
                  <social.icon className="h-5 w-5 text-red-500" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 border-b border-gray-700 inline-block pb-1">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index} className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="text-lg font-semibold mb-4 border-b border-gray-700 inline-block pb-1">
              Policies
            </h4>
            <ul className="space-y-3">
              {policies.map((policy, index) => (
                <li key={index} className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                  <Link
                    to={policy.path}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    {policy.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 border-b border-gray-700 inline-block pb-1">
              Contact Info
            </h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-red-500" />
                <a
                  href="mailto:support@wholesaleforone.com"
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  support@wholesaleforone.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-red-500" />
                <a
                  href="tel:+15551234567"
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  +1 (555) 123-4567
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-red-500" />
                <span className="text-gray-400">
                  123 Wholesale St, Business City, BC 12345
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-6 text-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} WholeSaleForOne. All rights
            reserved.
          </p>
        </div>
        
      </div>
      <div className="w-full bg-red-600 h-8 flex items-center text-black-1000 text-sm px-4">
  <Marquee speed={50} pauseOnHover gradient={false}>
    Unlock Special Discounts – Join Our WholeSaleForOne Today! &nbsp; | &nbsp; 
    Shop the Latest Trends at Unbeatable Prices – Only Here! &nbsp; | &nbsp; 
    New Arrivals Just Dropped!
  </Marquee>
</div>
    </footer>
  );
};

export default Footer;
