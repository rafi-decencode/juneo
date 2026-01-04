import React from 'react';
import { motion } from 'framer-motion';
import { Users, Award, Heart, Target, BookOpen, Star, Lightbulb, Globe } from 'lucide-react';

const About = () => {
  const leadershipTeam = [
    {
      title: "Academic Specialists",
      description: "Deep knowledge and experience in educational methodologies and curriculum development.",
      icon: BookOpen,
      color: "bg-blue-50 text-blue-700 border-blue-200"
    },
    {
      title: "Psychology Experts",
      description: "Understanding human development nuances and behavioral patterns in learning environments.",
      icon: Heart,
      color: "bg-green-50 text-green-700 border-green-200"
    },
    {
      title: "Ethics & Morality Guides",
      description: "Guiding integrity, character development, and moral reasoning in educational practices.",
      icon: Target,
      color: "bg-red-50 text-red-700 border-red-200"
    },
    {
      title: "Digital Education Specialists",
      description: "Leveraging technology for enhanced learning experiences and digital literacy.",
      icon: Lightbulb,
      color: "bg-purple-50 text-purple-700 border-purple-200"
    }
  ];

  const expertise = [
    {
      title: "Years of Experience",
      value: "10-18",
      description: "Each mentor brings extensive industry experience",
      icon: Award
    },
    {
      title: "Holistic Approach",
      value: "360°",
      description: "Comprehensive development methodology",
      icon: Globe
    },
    {
      title: "Personalized Guidance",
      value: "∞",
      description: "Individual attention for every student",
      icon: Star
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
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">About Juneo Life School</h1>
            <p className="text-xl lg:text-2xl text-neutral-600 max-w-4xl mx-auto leading-relaxed">
              Empowering the next generation through holistic education and character development 
              with expert mentors and innovative teaching methodologies.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Our Leadership</h2>
            <p className="text-xl text-neutral-600 max-w-4xl mx-auto mb-8">
              Juneo Life School is led by our visionary Founder & CEO, <strong>Ashraf Malayil</strong>, 
              who has brought together a team of expert mentors from diverse fields to create a 
              transformative educational experience.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {leadershipTeam.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`card border-2 ${member.color} group hover:shadow-2xl hover:scale-105`}
              >
                <div className="flex items-center justify-center mb-6">
                  <div className={`p-4 rounded-xl ${member.color.replace('border-', 'bg-').replace('text-', 'text-')} group-hover:scale-110 transition-transform duration-300`}>
                    <member.icon className="h-8 w-8" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-4 text-center">{member.title}</h3>
                <p className="text-neutral-600 leading-relaxed text-center">{member.description}</p>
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
            <h3 className="text-2xl lg:text-3xl font-bold mb-6">Expert Team Collaboration</h3>
            <p className="text-lg leading-relaxed opacity-95">
              Our multidisciplinary team of seasoned professionals works collaboratively to ensure 
              every aspect of student development is addressed with precision and care. Together, 
              we create a nurturing environment where academic excellence meets character development.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Experience & Expertise</h2>
            <p className="text-xl text-neutral-600 max-w-4xl mx-auto">
              Our team of seasoned mentors brings decades of combined experience across 
              diverse educational and professional domains.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {expertise.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card text-center hover:shadow-2xl group"
              >
                <div className="flex items-center justify-center mb-6">
                  <div className="p-3 bg-neutral-100 rounded-xl shadow-md group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="h-6 w-6 text-neutral-700" />
                  </div>
                </div>
                <div className="text-4xl font-bold gradient-text mb-4">{item.value}</div>
                <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>
                <p className="text-neutral-600 leading-relaxed">{item.description}</p>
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
            <h3 className="text-2xl lg:text-3xl font-semibold mb-6">Our Commitment to Excellence</h3>
            <p className="text-lg text-neutral-600 leading-relaxed">
              With their expertise and support, we aim to empower students to reach their full potential 
              and achieve their dreams. Together, we create a nurturing environment where academic excellence 
              meets character development, preparing students for success in all aspects of life.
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
            <h2 className="text-4xl lg:text-5xl font-bold mb-8">Creating Educational Excellence</h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">500+</div>
                <div className="text-neutral-600">Students Empowered</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">135</div>
                <div className="text-neutral-600">Hours of Excellence</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">360°</div>
                <div className="text-neutral-600">Holistic Development</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;