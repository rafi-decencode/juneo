import React from 'react';
import { motion } from 'framer-motion';
import { Target, Compass, Users, Lightbulb, Heart, Globe, BookOpen, Star } from 'lucide-react';

const Vision = () => {
  const visionPillars = [
    {
      title: "Academic Excellence",
      description: "Building a strong foundation for lifelong learning with comprehensive curriculum and innovative teaching methods.",
      icon: Lightbulb,
      color: "bg-blue-50 text-blue-700 border-blue-200"
    },
    {
      title: "Socio-Economic Awareness",
      description: "Understanding the world and its complexities, developing global citizenship and social responsibility.",
      icon: Globe,
      color: "bg-green-50 text-green-700 border-green-200"
    },
    {
      title: "Behavioral Development",
      description: "Cultivating emotional intelligence, well-rounded personalities, and strong character foundations.",
      icon: Heart,
      color: "bg-red-50 text-red-700 border-red-200"
    },
    {
      title: "Cultural Enrichment",
      description: "Appreciating diversity, promoting global citizenship, and embracing multicultural perspectives.",
      icon: Star,
      color: "bg-purple-50 text-purple-700 border-purple-200"
    }
  ];

  const missionAreas = [
    {
      title: "Behavioral Excellence",
      description: "Empower students to live a life guided by ethics and values, fostering a commitment to excellence that spans their entire professional journey. We focus on character building, integrity, and moral development.",
      color: "border-l-yellow-500 bg-yellow-50",
      icon: Target
    },
    {
      title: "Academic Mastery",
      description: "Strive for academic excellence, equipping students with the knowledge and skills necessary to excel in their chosen paths. Our comprehensive curriculum ensures deep understanding and practical application.",
      color: "border-l-blue-500 bg-blue-50",
      icon: BookOpen
    },
    {
      title: "Social Responsibility",
      description: "Cultivate a socially committed generation that prioritizes the greater good over selfish interests, promoting responsibility and community engagement. We develop leaders who serve society.",
      color: "border-l-green-500 bg-green-50",
      icon: Users
    },
    {
      title: "Cultural Appreciation",
      description: "Embrace and nurture the diversity of cultures, promoting an inclusive environment where students can thrive. We celebrate differences and build bridges across communities.",
      color: "border-l-purple-500 bg-purple-50",
      icon: Compass
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section-padding hero-gradient">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">Our Vision & Mission</h1>
            <p className="text-xl lg:text-2xl text-neutral-600 max-w-4xl mx-auto leading-relaxed">
              Shaping the future through holistic education that empowers students and professionals 
              to reach their full potential and make meaningful contributions to society.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Our Vision</h2>
            <p className="text-xl text-neutral-600 max-w-4xl mx-auto mb-8">
              At Juneo Life School, under Juneo Supplemental Education LLP, we envision a holistic 
              education system that empowers students and professionals to reach their full potential. 
              Our curriculum focuses on four foundational pillars:
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {visionPillars.map((pillar, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`card border-2 ${pillar.color} group hover:shadow-2xl hover:scale-105`}
              >
                <div className="flex items-center justify-center mb-6">
                  <div className={`p-4 rounded-xl ${pillar.color.replace('border-', 'bg-').replace('text-', 'text-')} group-hover:scale-110 transition-transform duration-300`}>
                    <pillar.icon className="h-8 w-8" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-4 text-center">{pillar.title}</h3>
                <p className="text-neutral-600 leading-relaxed text-center">{pillar.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="red-gradient text-white p-12 rounded-3xl text-center"
          >
            <h3 className="text-2xl lg:text-3xl font-bold mb-6">360-Degree Education Approach</h3>
            <p className="text-lg leading-relaxed opacity-95">
              Our comprehensive approach to education goes beyond traditional curricula, aiming to equip 
              students with the skills, knowledge, and character necessary to excel in their professional 
              and personal lives. By emphasizing finishing points, we strive to help students achieve 
              perfection and make a meaningful impact in the world.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Our Mission</h2>
            <p className="text-xl text-neutral-600 max-w-4xl mx-auto">
              At Juneo Life School, our mission is to empower the next generation with a strong 
              foundation in key areas that shape their character and capabilities.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {missionAreas.map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`card border-l-4 ${area.color} hover:shadow-2xl group`}
              >
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-white rounded-xl shadow-md group-hover:scale-110 transition-transform duration-300">
                    <area.icon className="h-6 w-6 text-neutral-700" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold mb-4">{area.title}</h3>
                    <p className="text-neutral-600 leading-relaxed">{area.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="card text-center"
          >
            <h3 className="text-2xl lg:text-3xl font-semibold mb-6">Implementation Strategy</h3>
            <p className="text-lg text-neutral-600 leading-relaxed">
              Our mission will be executed through comprehensive projects and initiatives that reach 
              villages, schools, clubs, and homes, ensuring a far-reaching impact that transforms 
              communities and lives. We believe in grassroots education that creates lasting change.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-8">Creating Lasting Impact</h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">500+</div>
                <div className="text-neutral-600">Lives Transformed</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">135</div>
                <div className="text-neutral-600">Hours of Excellence</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">360°</div>
                <div className="text-neutral-600">Holistic Approach</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Vision;