import React from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-yellow-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Get in Touch</h2>
          <p className="text-xl opacity-90">
            Ready to begin your journey with Juneo Life School? Contact us today!
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="bg-white bg-opacity-10 p-8 rounded-xl text-center">
            <Mail className="h-12 w-12 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Email Us</h3>
            <p className="opacity-90">rafi@decencode.com</p>
          </div>
          <div className="bg-white bg-opacity-10 p-8 rounded-xl text-center">
            <Phone className="h-12 w-12 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Call Us</h3>
            <p className="opacity-90">Available for consultation</p>
          </div>
          <div className="bg-white bg-opacity-10 p-8 rounded-xl text-center">
            <Clock className="h-12 w-12 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Office Hours</h3>
            <p className="opacity-90">10:00 AM - 3:00 PM</p>
          </div>
        </div>

        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">Juneo Supplemental Education LLP</h3>
          <p className="text-lg opacity-90 mb-8">
            Empowering lives through holistic education and comprehensive mentorship programs
          </p>
          <a
            href="#registration"
            className="bg-white text-yellow-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 inline-flex items-center"
          >
            Start Your Journey Today
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;