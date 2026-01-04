import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Users, Trophy, Target, Clock, Calendar, Star, Award } from 'lucide-react';

const Programs = () => {
  const corePrograms = [
    {
      title: "Holistic Students Mentorship",
      description: "Comprehensive development program combining academic excellence with life skills and character building.",
      icon: BookOpen,
      color: "bg-blue-50 text-blue-700 border-blue-200",
      duration: "135 Hours Total",
      features: ["Academic Foundation", "Behavioral Modification", "Experiential Camps", "Personal Development"]
    },
    {
      title: "Finishing School Program",
      description: "Professional development program for graduates focusing on career excellence and leadership skills.",
      icon: Trophy,
      color: "bg-green-50 text-green-700 border-green-200",
      duration: "26 Modules",
      features: ["Personal Branding", "Leadership Excellence", "Global Etiquette", "Career Development"]
    },
    {
      title: "Junior Business Person",
      description: "Entrepreneurship and business skills development program for young aspiring business leaders.",
      icon: Target,
      color: "bg-red-50 text-red-700 border-red-200",
      duration: "6 Months",
      features: ["Business Strategy", "Financial Literacy", "Marketing Skills", "Team Management"]
    },
    {
      title: "Age-Specific Development",
      description: "Tailored curriculum programs designed for different developmental stages and learning needs.",
      icon: Users,
      color: "bg-purple-50 text-purple-700 border-purple-200",
      duration: "Multiple Tracks",
      features: ["Junior Leaders", "Global Youngsters", "Young Visionaries", "Specialized Modules"]
    }
  ];

  const programBenefits = [
    {
      title: "Academic Excellence",
      description: "Structured curriculum that builds strong foundations for lifelong learning and academic success through innovative teaching methods.",
      color: "border-l-blue-500 bg-blue-50",
      icon: Award
    },
    {
      title: "Character Development",
      description: "Comprehensive approach to building integrity, values, and ethical decision-making skills for personal and professional growth.",
      color: "border-l-green-500 bg-green-50",
      icon: Star
    },
    {
      title: "Professional Skills",
      description: "Development of essential workplace competencies including leadership, communication, and critical thinking abilities.",
      color: "border-l-purple-500 bg-purple-50",
      icon: Trophy
    },
    {
      title: "Life Readiness",
      description: "Preparation for real-world challenges through practical experience, mentorship, and comprehensive skill development.",
      color: "border-l-yellow-500 bg-yellow-50",
      icon: Target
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
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">Our Programs</h1>
            <p className="text-xl lg:text-2xl text-neutral-600 max-w-4xl mx-auto leading-relaxed">
              Comprehensive educational programs designed for holistic development at every stage of life, 
              fostering academic excellence and character building through innovative methodologies.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Programs Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Core Programs</h2>
            <p className="text-xl text-neutral-600 max-w-4xl mx-auto mb-8">
              Our comprehensive suite of educational programs designed to address every aspect of 
              student development, from academic excellence to character building and professional readiness.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {corePrograms.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`card border-2 ${program.color} group hover:shadow-2xl hover:scale-105`}
              >
                <div className="flex items-center justify-center mb-6">
                  <div className={`p-4 rounded-xl ${program.color.replace('border-', 'bg-').replace('text-', 'text-')} group-hover:scale-110 transition-transform duration-300`}>
                    <program.icon className="h-8 w-8" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-4 text-center">{program.title}</h3>
                <p className="text-neutral-600 leading-relaxed text-center mb-4">{program.description}</p>
                <div className="text-center mb-4">
                  <span className="text-sm font-semibold text-neutral-500">{program.duration}</span>
                </div>
                <ul className="space-y-2">
                  {program.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-neutral-400 rounded-full mr-2"></div>
                      <span className="text-neutral-600">{feature}</span>
                    </li>
                  ))}
                </ul>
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
            <h3 className="text-2xl lg:text-3xl font-bold mb-6">Comprehensive Learning Journey</h3>
            <p className="text-lg leading-relaxed opacity-95">
              Our programs are designed to work synergistically, creating a complete educational experience 
              that prepares students not just for academic success, but for meaningful contributions to 
              society and fulfilling professional careers.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Program Benefits Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Program Benefits</h2>
            <p className="text-xl text-neutral-600 max-w-4xl mx-auto">
              Our programs deliver measurable outcomes across multiple dimensions of student 
              development, preparing them for success in academics, career, and life.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {programBenefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`card border-l-4 ${benefit.color} hover:shadow-2xl group`}
              >
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-white rounded-xl shadow-md group-hover:scale-110 transition-transform duration-300">
                    <benefit.icon className="h-6 w-6 text-neutral-700" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold mb-4">{benefit.title}</h3>
                    <p className="text-neutral-600 leading-relaxed">{benefit.description}</p>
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
            <h3 className="text-2xl lg:text-3xl font-semibold mb-6">Outcome-Driven Education</h3>
            <p className="text-lg text-neutral-600 leading-relaxed">
              Every program is designed with specific learning outcomes and measurable goals, 
              ensuring that students not only participate but truly develop the skills and 
              character traits necessary for lifelong success and meaningful contribution to society.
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
            <h2 className="text-4xl lg:text-5xl font-bold mb-8">Creating Tomorrow's Leaders</h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">1000+</div>
                <div className="text-neutral-600">Students Transformed</div>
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

export default Programs;