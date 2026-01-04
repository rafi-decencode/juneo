import React from 'react';
import { ArrowRight, Users, Award, Globe } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="pt-16 bg-gradient-to-br from-yellow-50 to-amber-50 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                Empowering Lives Through
                <span className="text-yellow-700 block">Holistic Education</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                At Juneo Life School, we provide 360-degree education that builds academic excellence, 
                behavioral development, socio-economic awareness, and cultural enrichment.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <a
                href="#registration"
                className="bg-yellow-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-yellow-800 transition-colors duration-200 flex items-center group"
              >
                Register Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
              </a>
              <a
                href="#programs"
                className="border-2 border-yellow-700 text-yellow-700 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-700 hover:text-white transition-colors duration-200"
              >
                Explore Programs
              </a>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="text-center">
                <Users className="h-12 w-12 text-yellow-700 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">500+</div>
                <div className="text-gray-600">Students Mentored</div>
              </div>
              <div className="text-center">
                <Award className="h-12 w-12 text-yellow-700 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">15+</div>
                <div className="text-gray-600">Expert Mentors</div>
              </div>
              <div className="text-center">
                <Globe className="h-12 w-12 text-yellow-700 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">135</div>
                <div className="text-gray-600">Total Program Hours</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://images.pexels.com/photos/1181534/pexels-photo-1181534.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Students learning together"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="absolute -top-4 -right-4 w-full h-full bg-yellow-200 rounded-2xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;