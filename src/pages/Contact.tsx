import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, User, Building } from 'lucide-react';

import emailjs from '@emailjs/browser';
import { EMAILJS_CONFIG } from '../config/emailjs';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const form = React.useRef<HTMLFormElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (!EMAILJS_CONFIG.SERVICE_ID || EMAILJS_CONFIG.SERVICE_ID === 'YOUR_SERVICE_ID') {
         console.warn('EmailJS Service ID is not configured');
         // Fallback for demo/development if config is missing using simulation
         setTimeout(() => {
            setIsSubmitted(true);
            setIsSubmitting(false);
            setTimeout(() => {
              setIsSubmitted(false);
              setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                message: ''
              });
            }, 3000);
         }, 1500);
         return;
      }

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
        reply_to: formData.email,
      };

      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        templateParams,
        EMAILJS_CONFIG.PUBLIC_KEY
      );

      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);

    } catch (error) {
      console.error('Failed to send email:', error);
      alert('Failed to send message. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      content: "rafi@decencode.com",
      description: "Send us your queries anytime",
      color: "bg-blue-50 text-blue-700"
    },
    {
      icon: Phone,
      title: "Call Us",
      content: "Available for consultation",
      description: "Speak directly with our team",
      color: "bg-green-50 text-green-700"
    },
    {
      icon: Clock,
      title: "Office Hours",
      content: "10:00 AM - 3:00 PM",
      description: "Monday to Friday",
      color: "bg-purple-50 text-purple-700"
    },
    {
      icon: MapPin,
      title: "Location",
      content: "Juneo Supplemental Education LLP",
      description: "Serving students globally",
      color: "bg-yellow-50 text-yellow-700"
    }
  ];

  const faqs = [
    {
      question: "How do I register for programs?",
      answer: "You can register through our online registration form or contact us directly for assistance."
    },
    {
      question: "What age groups do you serve?",
      answer: "We offer programs for students from 4 years old to professionals, with age-specific curricula."
    },
    {
      question: "Are the programs online or offline?",
      answer: "We offer a hybrid model with both online sessions and offline experiential learning camps."
    },
    {
      question: "How can parents get involved?",
      answer: "We have comprehensive parent engagement programs including PTA, volunteer opportunities, and regular meetings."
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
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">Get in Touch</h1>
            <p className="text-xl lg:text-2xl text-neutral-600 max-w-3xl mx-auto">
              Ready to begin your journey with Juneo Life School? We're here to help you every step of the way.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mb-20">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card text-center group hover:shadow-2xl hover:scale-105"
              >
                <div className={`inline-flex p-4 rounded-xl ${info.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <info.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{info.title}</h3>
                <p className="text-lg font-medium text-neutral-800 mb-2">{info.content}</p>
                <p className="text-neutral-600 text-sm">{info.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Company Info */}
      <section className="section-padding bg-neutral-50">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="card p-8">
                <h2 className="text-3xl font-bold mb-6">Send us a Message</h2>
                <p className="text-neutral-600 mb-8">
                  Have questions about our programs? Want to schedule a consultation? 
                  Fill out the form below and we'll get back to you promptly.
                </p>

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="bg-green-100 text-green-700 p-4 rounded-xl mb-4">
                      <MessageSquare className="h-8 w-8 mx-auto mb-2" />
                      <h3 className="text-lg font-semibold">Message Sent!</h3>
                      <p className="text-sm">We'll get back to you within 24 hours.</p>
                    </div>
                  </motion.div>
                ) : (
                  <form ref={form} onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="form-label">
                          Full Name <span className="required">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="form-input"
                          placeholder="Enter your full name"
                        />
                      </div>
                      <div>
                        <label className="form-label">
                          Email Address <span className="required">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="form-input"
                          placeholder="Enter your email"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="form-label">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="form-input"
                          placeholder="Enter your phone number"
                        />
                      </div>
                      <div>
                        <label className="form-label">
                          Subject <span className="required">*</span>
                        </label>
                        <select
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          required
                          className="form-input"
                        >
                          <option value="">Select a subject</option>
                          <option value="Program Inquiry">Program Inquiry</option>
                          <option value="Registration Help">Registration Help</option>
                          <option value="Parent Engagement">Parent Engagement</option>
                          <option value="General Question">General Question</option>
                          <option value="Partnership">Partnership Opportunity</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="form-label">
                        Message <span className="required">*</span>
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={5}
                        className="form-input resize-none"
                        placeholder="Tell us how we can help you..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary w-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                          Sending Message...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Company Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* About Section */}
              <div className="card p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Building className="h-8 w-8 text-yellow-700" />
                  <h2 className="text-3xl font-bold">Juneo Life School</h2>
                </div>
                <p className="text-neutral-600 leading-relaxed mb-6">
                  Under Juneo Supplemental Education LLP, we are committed to providing holistic education 
                  that empowers students and professionals to reach their full potential through our 
                  comprehensive 360-degree approach to learning and development.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <User className="h-5 w-5 text-yellow-700" />
                    <span className="font-medium">Founded by Ashraf Malayil</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Building className="h-5 w-5 text-yellow-700" />
                    <span className="font-medium">Juneo Supplemental Education LLP</span>
                  </div>
                </div>
              </div>

              {/* FAQ Section */}
              <div className="card p-8">
                <h3 className="text-2xl font-bold mb-6">Frequently Asked Questions</h3>
                <div className="space-y-4">
                  {faqs.map((faq, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="border-b border-neutral-200 pb-4 last:border-b-0"
                    >
                      <h4 className="font-semibold text-neutral-800 mb-2">{faq.question}</h4>
                      <p className="text-neutral-600 text-sm">{faq.answer}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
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
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl leading-relaxed mb-8 opacity-95">
              Don't wait to begin your educational journey. Contact us today to learn more about our programs 
              and how we can help you achieve your goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:rafi@decencode.com"
                className="bg-white text-red-700 px-8 py-4 rounded-xl font-semibold hover:bg-neutral-50 transition-colors duration-300 inline-flex items-center justify-center group"
              >
                Email Us Directly
                <Mail className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
              </a>
              <a
                href="/registration"
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-red-700 transition-colors duration-300"
              >
                Register Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;