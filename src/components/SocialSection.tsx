import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";


import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";
import { FiShield, FiRefreshCcw, FiFileText } from "react-icons/fi";
import { FiHome, FiShoppingBag, FiInfo, FiPhoneCall } from "react-icons/fi";

const SocialSection: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="container mx-auto px-4">
        {/* Also Available On */}
        <div className="text-center mb-8">
          <h3 className="text-xl font-semibold inline-block border-b-2 border-white pb-1">
            Also Available On
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

{/* Quick Links */}
<div>
  <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
  <ul className="space-y-3">
    <li className="flex items-center space-x-2">
      <FiHome className="text-primary w-5 h-5" />
      <a href="#" className="hover:text-red-500">Home</a>
    </li>
    <li className="flex items-center space-x-2">
      <FiShoppingBag className="text-primary w-5 h-5" />
      <a href="#" className="hover:text-red-500">Shop</a>
    </li>
    <li className="flex items-center space-x-2">
      <FiInfo className="text-primary w-5 h-5" />
      <a href="#" className="hover:text-red-500">About Us</a>
    </li>
    <li className="flex items-center space-x-2">
      <FiPhoneCall className="text-primary w-5 h-5" />
      <a href="#" className="hover:text-red-500">Contact</a>
    </li>
  </ul>
</div>



{/* Policies */}
<div>
  <h3 className="text-lg font-semibold mb-4">Policies</h3>
  <ul className="space-y-3">
    <li className="flex items-center space-x-2">
      <FiShield className="text-primary w-5 h-5" />
      <a href="#" className="hover:text-red-500">Privacy Policy</a>
    </li>
    <li className="flex items-center space-x-2">
      <FiRefreshCcw className="text-primary w-5 h-5" />
      <a href="#" className="hover:text-red-500">Return Policy</a>
    </li>
    <li className="flex items-center space-x-2">
      <FiFileText className="text-primary w-5 h-5" />
      <a href="#" className="hover:text-red-500">Terms &amp; Conditions</a>
    </li>
  </ul>
</div>


          {/* Contact Info */}
        <div>
  <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
  <ul className="space-y-3">
    <li className="flex items-center space-x-2">
      <FiMapPin className="text-primary w-5 h-5" />
      <span>123, Example Street, City</span>
    </li>
    <li className="flex items-center space-x-2">
      <FiPhone className="text-primary w-5 h-5" />
      <span>+91 98765 43210</span>
    </li>
    <li className="flex items-center space-x-2">
      <FiMail className="text-primary w-5 h-5" />
      <span>support@deodap.in</span>
    </li>
  </ul>
</div>

          {/* Social Icons */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-red-500"><FaFacebookF size={20} /></a>
              <a href="#" className="hover:text-red-500"><FaInstagram size={20} /></a>
              <a href="#" className="hover:text-red-500"><FaTwitter size={20} /></a>
              <a href="#" className="hover:text-red-500"><FaYoutube size={20} /></a>
            </div>
          </div>
        </div>

        
      </div>
    </footer>
  );
};

export default SocialSection;
