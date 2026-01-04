import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Users, Award, Globe, BookOpen, Target, Heart, Lightbulb } from 'lucide-react';

const Home = () => {
  const stats = [
    { icon: Users, value: '500+', label: 'Students Mentored' },
    { icon: Award, value: '15+', label: 'Expert Mentors' },
    { icon: Globe, value: '135', label: 'Total Program Hours' },
    { icon: BookOpen, value: '4', label: 'Core Programs' },
  ];

  const features = [
    {
      icon: Target,
      title: 'Academic Excellence',
      description: 'Building strong foundations for lifelong learning with comprehensive curriculum.',
      color: 'bg-blue-50 text-blue-700'
    },
    {
      icon: Heart,
      title: 'Behavioral Development',
      description: 'Cultivating emotional intelligence and well-rounded personalities.',
      color: 'bg-red-50 text-red-700'
    },
    {
      icon: Users,
      title: 'Social Awareness',
      description: 'Understanding the world and developing socio-economic consciousness.',
      color: 'bg-green-50 text-green-700'
    },
    {
      icon: Lightbulb,
      title: 'Cultural Enrichment',
      description: 'Appreciating diversity and promoting global citizenship values.',
      color: 'bg-purple-50 text-purple-700'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient py-20 flex items-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"></div>
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-5 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8 lg:col-span-3"
            >
              <div className="space-y-6">
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                  className="text-4xl lg:text-6xl font-bold leading-snug"
                  style={{ fontSize: '2.9rem' }}
                >
                  Empowering Lives Through
                  <span className="gradient-text block mt-2">Holistic Education</span>
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="text-lg lg:text-xl text-neutral-600 leading-relaxed max-w-2xl"
                >
                  At Juneo Life School, we provide 360-degree education that builds academic excellence, 
                  behavioral development, socio-economic awareness, and cultural enrichment.
                </motion.p>
              </div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link to="/registration" className="btn-primary inline-flex items-center justify-center group">
                  Register Now
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
                <Link to="/programs" className="btn-secondary inline-flex items-center justify-center">
                  Explore Programs
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative lg:col-span-2"
            >
              <div className="relative z-10">
                <img
                  src="https://images.pexels.com/photos/1181534/pexels-photo-1181534.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Students learning together"
                  className="rounded-3xl shadow-2xl w-full"
                />
              </div>
              <div className="absolute -top-6 -right-6 w-full h-full bg-gradient-to-br from-red-200 to-red-300 rounded-3xl -z-10"></div>
              <div className="absolute -bottom-6 -left-6 w-3/4 h-3/4 bg-gradient-to-tr from-red-100 to-red-200 rounded-3xl -z-20"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="inline-flex p-4 bg-red-50 rounded-2xl mb-4 group-hover:bg-red-100 transition-colors">
                  <stat.icon className="h-8 w-8 text-red-700" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-2">{stat.value}</div>
                <div className="text-neutral-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Our Educational Pillars</h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              We focus on four foundational pillars that create well-rounded individuals ready for success.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card group hover:shadow-2xl"
              >
                <div className={`inline-flex p-3 rounded-xl ${feature.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                <p className="text-neutral-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Why Choose Juneo Life School?</h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              We stand apart with our unique approach to education that goes beyond traditional learning
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="card text-center group hover:shadow-2xl"
            >
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Users className="h-10 w-10 text-red-700" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Expert Mentorship</h3>
              <p className="text-neutral-600 leading-relaxed mb-6">
                Learn from industry experts with 10-18 years of experience across diverse fields including 
                academics, psychology, ethics, and digital education.
              </p>
              <ul className="text-left space-y-2 text-sm text-neutral-600">
                <li className="flex items-center"><div className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2"></div>Personalized guidance</li>
                <li className="flex items-center"><div className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2"></div>Industry insights</li>
                <li className="flex items-center"><div className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2"></div>Career development</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="card text-center group hover:shadow-2xl"
            >
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="h-10 w-10 text-blue-700" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Comprehensive Curriculum</h3>
              <p className="text-neutral-600 leading-relaxed mb-6">
                Our 135-hour program combines online learning with hands-on offline camps, 
                covering academic excellence and life skills development.
              </p>
              <ul className="text-left space-y-2 text-sm text-neutral-600">
                <li className="flex items-center"><div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div>100 hours online sessions</li>
                <li className="flex items-center"><div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div>35 hours experiential camps</li>
                <li className="flex items-center"><div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div>Age-specific programs</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="card text-center group hover:shadow-2xl"
            >
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Globe className="h-10 w-10 text-green-700" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Global Perspective</h3>
              <p className="text-neutral-600 leading-relaxed mb-6">
                Develop cultural awareness, global citizenship values, and socio-economic understanding 
                to thrive in an interconnected world.
              </p>
              <ul className="text-left space-y-2 text-sm text-neutral-600">
                <li className="flex items-center"><div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div>Cultural enrichment</li>
                <li className="flex items-center"><div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div>Social responsibility</li>
                <li className="flex items-center"><div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div>Global citizenship</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Success Stories</h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Hear from students and parents who have experienced transformation through our programs
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="card group hover:shadow-2xl"
            >
              <div className="flex items-center mb-6">
                <img
                  src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100"
                  alt="Student testimonial"
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-lg">Priya Sharma</h4>
                  <p className="text-neutral-600 text-sm">Class 10 Student</p>
                </div>
              </div>
              <p className="text-neutral-600 leading-relaxed mb-4">
                "The holistic mentorship program completely changed my approach to learning. 
                I not only improved academically but also gained confidence in public speaking and leadership."
              </p>
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>⭐</span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="card group hover:shadow-2xl"
            >
              <div className="flex items-center mb-6">
                <img
                  src="https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=100"
                  alt="Parent testimonial"
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-lg">Rajesh Kumar</h4>
                  <p className="text-neutral-600 text-sm">Parent</p>
                </div>
              </div>
              <p className="text-neutral-600 leading-relaxed mb-4">
                "As a parent, I'm amazed by the transformation in my child's behavior and academic performance. 
                The mentors truly care about each student's individual growth."
              </p>
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>⭐</span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="card group hover:shadow-2xl"
            >
              <div className="flex items-center mb-6">
                <img
                  src="https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=100"
                  alt="Graduate testimonial"
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-lg">Anita Patel</h4>
                  <p className="text-neutral-600 text-sm">Graduate Professional</p>
                </div>
              </div>
              <p className="text-neutral-600 leading-relaxed mb-4">
                "The finishing school program prepared me for the corporate world like nothing else. 
                I gained essential life skills and professional etiquette that set me apart."
              </p>
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>⭐</span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Programs Overview Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Our Programs</h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Comprehensive programs designed for different age groups and career stages
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="card group hover:shadow-2xl"
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  <BookOpen className="h-6 w-6 text-red-700" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold">Holistic Students Mentorship</h3>
                  <p className="text-neutral-600">135 Hours Total Program</p>
                </div>
              </div>
              <p className="text-neutral-600 leading-relaxed mb-6">
                Comprehensive development program combining academic excellence with life skills, 
                behavioral modification, and experiential learning camps.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-red-50 p-3 rounded-lg text-center">
                  <div className="text-2xl font-bold text-red-700">100</div>
                  <div className="text-sm text-neutral-600">Online Hours</div>
                </div>
                <div className="bg-red-50 p-3 rounded-lg text-center">
                  <div className="text-2xl font-bold text-red-700">35</div>
                  <div className="text-sm text-neutral-600">Offline Hours</div>
                </div>
              </div>
              <Link to="/programs" className="btn-secondary inline-flex items-center">
                Learn More <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="card group hover:shadow-2xl"
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                  <Award className="h-6 w-6 text-blue-700" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold">Finishing School Program</h3>
                  <p className="text-neutral-600">For Graduates & Professionals</p>
                </div>
              </div>
              <p className="text-neutral-600 leading-relaxed mb-6">
                Professional development program with 26 comprehensive modules covering leadership, 
                communication, etiquette, and career excellence.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-blue-50 p-3 rounded-lg text-center">
                  <div className="text-2xl font-bold text-blue-700">26</div>
                  <div className="text-sm text-neutral-600">Modules</div>
                </div>
                <div className="bg-blue-50 p-3 rounded-lg text-center">
                  <div className="text-2xl font-bold text-blue-700">∞</div>
                  <div className="text-sm text-neutral-600">Career Growth</div>
                </div>
              </div>
              <Link to="/programs" className="btn-secondary inline-flex items-center">
                Learn More <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Frequently Asked Questions</h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Get answers to common questions about our programs and approach
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="grid gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="card"
              >
                <h3 className="text-xl font-semibold mb-3">What makes Juneo Life School different?</h3>
                <p className="text-neutral-600 leading-relaxed">
                  Our 360-degree approach combines academic excellence with behavioral development, 
                  socio-economic awareness, and cultural enrichment. We focus on holistic development 
                  rather than just academic achievement.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="card"
              >
                <h3 className="text-xl font-semibold mb-3">What age groups do you serve?</h3>
                <p className="text-neutral-600 leading-relaxed">
                  We offer programs for students from 4 years old to professionals. Our age-specific 
                  programs include Junior Leaders (4-7 years), Global Youngsters (8-12 years), 
                  Young Visionaries (14-17 years), and professional development programs.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="card"
              >
                <h3 className="text-xl font-semibold mb-3">How do online and offline sessions work?</h3>
                <p className="text-neutral-600 leading-relaxed">
                  Our hybrid model combines 100 hours of online interactive sessions with 35 hours 
                  of hands-on offline experiential learning camps. This approach ensures both 
                  theoretical knowledge and practical application.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="card"
              >
                <h3 className="text-xl font-semibold mb-3">How can parents get involved?</h3>
                <p className="text-neutral-600 leading-relaxed">
                  We believe in strong parent-school partnerships. Parents can participate through 
                  regular meetings, our Parent-Teacher Association (PTA), volunteer opportunities, 
                  and open communication channels with our mentors.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding red-gradient text-white">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Begin Your Journey?</h2>
            <p className="text-xl mb-8 opacity-90 leading-relaxed">
              Join over 500 students who have transformed their lives through our comprehensive 
              holistic education programs. Take the first step towards academic excellence, 
              personal growth, and professional success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/registration" 
                className="bg-white text-red-700 px-10 py-4 rounded-xl font-semibold hover:bg-neutral-50 transition-all duration-300 inline-flex items-center justify-center group shadow-lg hover:shadow-xl"
              >
                Register Now - Limited Seats
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <Link 
                to="/about" 
                className="border-2 border-white text-white px-10 py-4 rounded-xl font-semibold hover:bg-white hover:text-red-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Schedule a Free Consultation
              </Link>
            </div>
            <p className="text-sm opacity-75 mt-6">
              📞 Office Hours: 10:00 AM - 3:00 PM | 📧 rafi@decencode.com
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;