import React from 'react';
import { GraduationCap, Mail, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <div className="flex items-center mb-4">
              <GraduationCap className="h-8 w-8 text-yellow-400" />
              <span className="ml-2 text-xl font-bold">Juneo Life School</span>
            </div>
            <p className="text-gray-300 leading-relaxed mb-4">
              Under Juneo Supplemental Education LLP, we provide holistic education that empowers 
              students and professionals to reach their full potential through our 360-degree approach.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-yellow-400" />
                <span className="text-sm">rafi@decencode.com</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Programs</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#programs" className="hover:text-yellow-400 transition-colors">Holistic Mentorship</a></li>
              <li><a href="#programs" className="hover:text-yellow-400 transition-colors">Finishing School</a></li>
              <li><a href="#programs" className="hover:text-yellow-400 transition-colors">Junior Business</a></li>
              <li><a href="#programs" className="hover:text-yellow-400 transition-colors">Age-Specific Programs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#about" className="hover:text-yellow-400 transition-colors">About Us</a></li>
              <li><a href="#vision" className="hover:text-yellow-400 transition-colors">Vision & Mission</a></li>
              <li><a href="#parent-engagement" className="hover:text-yellow-400 transition-colors">Parent Engagement</a></li>
              <li><a href="#registration" className="hover:text-yellow-400 transition-colors">Registration</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2024 Juneo Life School - Juneo Supplemental Education LLP. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;