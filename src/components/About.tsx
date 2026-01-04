import React from 'react';
import { Users, Brain, Heart, Globe2 } from 'lucide-react';

const About = () => {
  const team = [
    {
      role: "Academic Specialists",
      description: "Deep knowledge and experience in education",
      icon: Brain,
    },
    {
      role: "Psychologists",
      description: "Understanding human development nuances",
      icon: Heart,
    },
    {
      role: "Ethics Experts",
      description: "Guiding students on the path of integrity",
      icon: Users,
    },
    {
      role: "Digital Education Specialists",
      description: "Leveraging technology for enhanced learning",
      icon: Globe2,
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Juneo Life School</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Led by our visionary Founder & CEO, Ashraf Malayil, we bring together expert mentors 
            from diverse fields to provide comprehensive education.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src="https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Educational mentorship"
              className="rounded-2xl shadow-lg"
            />
          </div>
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-900">Our Leadership</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              Juneo Life School is under the umbrella of Juneo Supplemental Education LLP, 
              founded with the vision to create a holistic education system that empowers 
              students and professionals to reach their full potential.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our team of seasoned mentors, with 10 to 18 years of experience in the education 
              industry, is dedicated to providing personalized guidance and mentorship to help 
              students achieve their dreams.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div key={index} className="text-center p-6 bg-yellow-50 rounded-xl hover:shadow-lg transition-shadow duration-300">
              <member.icon className="h-12 w-12 text-yellow-700 mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-gray-900 mb-2">{member.role}</h4>
              <p className="text-gray-600">{member.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;