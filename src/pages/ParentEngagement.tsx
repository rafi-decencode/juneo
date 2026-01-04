import React from 'react';
import { motion } from 'framer-motion';
import { Users, MessageCircle, HandHeart, Phone, TrendingUp, Heart, MessageSquare, Target } from 'lucide-react';

const ParentEngagement = () => {
  const engagementStrategies = [
    {
      title: "Regular Parent-Teacher Meetings",
      description: "Scheduled meetings to keep parents informed about their child's progress and involve them in decision-making processes.",
      icon: Users,
      color: "bg-blue-50 text-blue-700 border-blue-200"
    },
    {
      title: "Parent-Teacher Association (PTA)",
      description: "Platform for parents to collaborate, share ideas, and contribute to school growth and development initiatives.",
      icon: HandHeart,
      color: "bg-green-50 text-green-700 border-green-200"
    },
    {
      title: "Volunteer Opportunities",
      description: "Various ways for parents to get involved in school activities, events, and decision-making processes.",
      icon: Target,
      color: "bg-red-50 text-red-700 border-red-200"
    },
    {
      title: "Open Communication Channels",
      description: "Regular communication through email, phone calls, and parent-teacher conferences for continuous engagement.",
      icon: Phone,
      color: "bg-purple-50 text-purple-700 border-purple-200"
    }
  ];

  const benefits = [
    {
      title: "Enhanced Academic Performance",
      description: "When parents are involved in their child's education, students are more likely to achieve academic success and develop a love for learning through collaborative support.",
      color: "border-l-blue-500 bg-blue-50",
      icon: TrendingUp
    },
    {
      title: "Improved Behavior and Attitudes",
      description: "Parent-school engagement helps promote positive behavior, discipline, and attitudes towards education, creating a supportive learning environment.",
      color: "border-l-green-500 bg-green-50",
      icon: Heart
    },
    {
      title: "Better Communication",
      description: "Regular communication ensures everyone works together to support the child's growth and development with shared understanding and goals.",
      color: "border-l-purple-500 bg-purple-50",
      icon: MessageSquare
    },
    {
      title: "Increased Parental Confidence",
      description: "Parents gain deeper understanding of their child's strengths, weaknesses, and needs for more effective support and guidance at home.",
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
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">Parent-School Engagement</h1>
            <p className="text-xl lg:text-2xl text-neutral-600 max-w-4xl mx-auto leading-relaxed">
              A Key to Holistic Development - Building Strong Partnerships for Student Success 
              through collaborative education and shared responsibility.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Our Philosophy</h2>
            <p className="text-xl text-neutral-600 max-w-4xl mx-auto mb-8">
              At Juneo Life School, we firmly believe that a strong partnership between parents, students, 
              and mentors is essential for the holistic development of a child. We recognize that parents 
              are their child's first and most influential teachers.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="red-gradient text-white p-12 rounded-3xl text-center"
          >
            <h3 className="text-2xl lg:text-3xl font-bold mb-6">Collaborative Education Approach</h3>
            <p className="text-lg leading-relaxed opacity-95">
              We strive to work collaboratively with parents to provide a supportive and nurturing 
              environment that fosters academic excellence, emotional intelligence, and social responsibility. 
              Together, we create a foundation for lifelong success and meaningful community engagement.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Why Parent-School Engagement Matters</h2>
            <p className="text-xl text-neutral-600 max-w-4xl mx-auto">
              The profound impact of collaborative education on student development and 
              academic achievement through meaningful partnerships.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {benefits.map((benefit, index) => (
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
            <h3 className="text-2xl lg:text-3xl font-semibold mb-6">Partnership Impact</h3>
            <p className="text-lg text-neutral-600 leading-relaxed">
              Research consistently shows that meaningful parent-school engagement leads to improved 
              academic outcomes, stronger social-emotional development, and increased student motivation 
              and success across all educational levels.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Engagement Strategies Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">How We Engage with Parents</h2>
            <p className="text-xl text-neutral-600 max-w-4xl mx-auto mb-8">
              Multiple touchpoints and strategies for meaningful collaboration that strengthen 
              the educational journey and support student development at every stage.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {engagementStrategies.map((strategy, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`card border-2 ${strategy.color} group hover:shadow-2xl hover:scale-105`}
              >
                <div className="flex items-center justify-center mb-6">
                  <div className={`p-4 rounded-xl ${strategy.color.replace('border-', 'bg-').replace('text-', 'text-')} group-hover:scale-110 transition-transform duration-300`}>
                    <strategy.icon className="h-8 w-8" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-4 text-center">{strategy.title}</h3>
                <p className="text-neutral-600 leading-relaxed text-center">{strategy.description}</p>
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
            <h3 className="text-2xl lg:text-3xl font-bold mb-6">Continuous Partnership</h3>
            <p className="text-lg leading-relaxed opacity-95">
              Our engagement approach is designed to be ongoing and adaptive, ensuring that parents 
              remain active participants in their child's educational journey while providing them 
              with the tools and resources needed for effective support at home.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-8">Creating Lasting Impact Together</h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">100%</div>
                <div className="text-neutral-600">Parent Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">85%</div>
                <div className="text-neutral-600">Academic Improvement</div>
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

export default ParentEngagement;