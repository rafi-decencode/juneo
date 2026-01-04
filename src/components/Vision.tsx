import React from 'react';
import { Target, Compass, Users, Lightbulb } from 'lucide-react';

const Vision = () => {
  const visionPillars = [
    {
      title: "Academic Excellence",
      description: "Building a strong foundation for lifelong learning",
      icon: Lightbulb,
      color: "bg-blue-100 text-blue-700"
    },
    {
      title: "Socio-Economic Awareness",
      description: "Understanding the world and its complexities",
      icon: Users,
      color: "bg-green-100 text-green-700"
    },
    {
      title: "Behavioral Development",
      description: "Cultivating emotional intelligence and well-rounded personalities",
      icon: Target,
      color: "bg-purple-100 text-purple-700"
    },
    {
      title: "Cultural Enrichment",
      description: "Appreciating diversity and promoting global citizenship",
      icon: Compass,
      color: "bg-red-100 text-red-700"
    }
  ];

  const missionAreas = [
    {
      title: "Behavioral",
      description: "Empower students to live a life guided by ethics and values, fostering a commitment to excellence that spans their entire professional journey.",
      color: "border-yellow-500"
    },
    {
      title: "Academic",
      description: "Strive for academic excellence, equipping students with the knowledge and skills necessary to excel in their chosen paths.",
      color: "border-blue-500"
    },
    {
      title: "Social",
      description: "Cultivate a socially committed generation that prioritizes the greater good over selfish interests, promoting responsibility and community.",
      color: "border-green-500"
    },
    {
      title: "Cultural",
      description: "Embrace and nurture the diversity of cultures, promoting an inclusive environment where students can thrive.",
      color: "border-purple-500"
    }
  ];

  return (
    <section id="vision" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Vision Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Vision</h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8">
            At Juneo Life School, under Juneo Supplemental Education LLP, we envision a holistic 
            education system that empowers students and professionals to reach their full potential. 
            Our curriculum focuses on four foundational pillars:
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {visionPillars.map((pillar, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className={`inline-flex p-3 rounded-full ${pillar.color} mb-4`}>
                <pillar.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{pillar.title}</h3>
              <p className="text-gray-600 leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-yellow-700 text-white p-8 rounded-2xl mb-20">
          <p className="text-lg text-center leading-relaxed">
            Our 360-degree approach to education goes beyond traditional curricula, aiming to equip 
            students with the skills, knowledge, and character necessary to excel in their professional 
            and personal lives. By emphasizing finishing points, we strive to help students achieve 
            perfection and make a meaningful impact in the world.
          </p>
        </div>

        {/* Mission Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Mission</h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            At Juneo Life School, our mission is to empower the next generation with a strong 
            foundation in key areas that shape their character and capabilities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {missionAreas.map((area, index) => (
            <div key={index} className={`bg-white p-8 rounded-xl shadow-lg border-l-4 ${area.color} hover:shadow-xl transition-shadow duration-300`}>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">{area.title}</h3>
              <p className="text-gray-600 leading-relaxed">{area.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4 text-center">Implementation</h3>
          <p className="text-lg text-gray-600 text-center leading-relaxed">
            Our mission will be executed through projects and initiatives that reach villages, schools, 
            clubs, and homes, ensuring a far-reaching impact that transforms communities and lives.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Vision;