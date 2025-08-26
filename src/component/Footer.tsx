import React from "react";
import { Facebook, Twitter, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#111111] text-gray-400 text-sm">
      <div className="max-w-[1440px] mx-auto px-6 py-12">
        {/* Top Row: Logo + Email + Phone */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-700 pb-8 mb-8">
          <h2 className="text-white text-2xl font-semibold mb-6 md:mb-0">
            LOGO
          </h2>
          <div className="flex flex-col md:flex-row gap-2 md:gap-16 text-white text-base">
            <p>info@brand.com</p>
            <p>+65 8808 2159</p>
          </div>
        </div>

        {/* Middle Row: About + Links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* About Section */}
          <div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Lorem ipsum dolor sit amet,
              consectetur adipiscing elitcetur
              adipiscing elit.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="p-2 bg-gray-800 rounded-md hover:bg-gray-700"
              >
                <Facebook className="w-4 h-4 text-white" />
              </a>
              <a
                href="#"
                className="p-2 bg-gray-800 rounded-md hover:bg-gray-700"
              >
                <Twitter className="w-4 h-4 text-white" />
              </a>
              <a
                href="#"
                className="p-2 bg-gray-800 rounded-md hover:bg-gray-700"
              >
                <Instagram className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-white font-semibold mb-4">Solutions</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">Reyal</a></li>
              <li><a href="#" className="hover:text-white">Luminicell</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">Get Started</a></li>
              <li><a href="#" className="hover:text-white">Technology</a></li>
              <li><a href="#" className="hover:text-white">Newsroom</a></li>
              <li><a href="#" className="hover:text-white">Careers</a></li>
            </ul>
          </div>

          {/* Who are We */}
          <div>
            <h4 className="text-white font-semibold mb-4">Who are We</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">Brand at a Glance</a></li>
              <li><a href="#" className="hover:text-white">Mission & Vision</a></li>
              <li><a href="#" className="hover:text-white">Our Team</a></li>
              <li><a href="#" className="hover:text-white">Partnerships</a></li>
              <li><a href="#" className="hover:text-white">Sustainability & Social Impact</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-gray-700 pt-6 text-xs text-gray-500">
          <p>© 2025 Brand. All rights reserved.</p>
          <div className="flex flex-wrap gap-6 mt-3 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Cookies</a>
            <a href="#" className="hover:text-white">Designed and Powered by Quitis.</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
