import React, { useState } from 'react';
import { Clock, Users, BookOpen, Star, ChevronRight } from 'lucide-react';

const Programs = () => {
  const [activeProgram, setActiveProgram] = useState('holistic');

  const programs = {
    holistic: {
      title: "Holistic Students Mentorship Program",
      duration: "135 Hours Total",
      image: "https://images.pexels.com/photos/1181534/pexels-photo-1181534.jpeg?auto=compress&cs=tinysrgb&w=800",
      overview: "Comprehensive program combining online and offline sessions for complete student development.",
      structure: {
        online: 100,
        offline: 35
      },
      modules: [
        {
          title: "Academic Foundation (40 hours)",
          options: [
            {
              name: "Basics Building",
              subjects: ["Language: 10 hours", "Maths: 10 hours", "Science: 10 hours", "Assessments: 10 hours"]
            },
            {
              name: "Olympiads Foundation", 
              subjects: ["Mental Ability: 8 hours", "Question Making: 8 hours", "Language: 6 hours", "Science & Maths: 8 hours", "Assessments: 10 hours"]
            }
          ]
        },
        {
          title: "Behavioral Modification and Life Skills (60 hours)",
          subjects: [
            "Behavioral Modification: 12 hours",
            "Social Skills: 10 hours", 
            "Finishing School Syllabus: 10 hours",
            "Public Speaking: 8 hours",
            "Digital Etiquettes: 5 hours",
            "Moral Etiquettes: 5 hours",
            "Goal Setting and Time Management: 10 hours"
          ]
        }
      ],
      offlineActivities: [
        "Day 1: Team Building and Collaboration (7 hours)",
        "Day 2: Emotional Intelligence and Empathy (7 hours)", 
        "Day 3: Leadership and Communication (7 hours)",
        "Day 4: Problem-Solving and Adaptability (14 hours)"
      ]
    },
    finishing: {
      title: "Finishing School For Graduates & Professionals",
      duration: "26 Comprehensive Modules",
      image: "https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=800",
      overview: "Professional development program designed to enhance personal and professional skills.",
      modules: [
        "Mind Insights: Unlocking Potential",
        "Empowering Excellence: Building Confidence", 
        "Personal Branding & Elevate Your Image",
        "Global Citizenship: Mastering Etiquette",
        "Linguistic Mastery: Breaking Barriers",
        "Leadership Excellence: Inspiring Others",
        "Effective Communication: The Art of Influence",
        "Holistic Wellbeing: Body, Mind, and Spirit",
        "Productivity and Balance: Achieving Harmony",
        "Event Mastery: Creating Unforgettable Experiences",
        "Refined Afternoon: The Art of High Tea",
        "Social Elegance: Navigating with Poise",
        "Networking Mastery: Building Meaningful Connections",
        "Financial Wisdom: Securing Your Future",
        "Career Excellence: Charting Your Path",
        "Professional Development: Corporate Readiness",
        "Corporate Politeness: Professionalism in the Workplace",
        "Home Harmony: Managing Your Space",
        "Sustainable Living: Green Practices for a Better World",
        "Artistic Expression: Music and Voice",
        "Dramatic Arts: Performance and Expression",
        "Style Evolution: Curating Your Wardrobe",
        "Culinary Arts: The Joy of Cooking",
        "Empowerment through Knowledge: Understanding Your Rights",
        "Cultural Heritage: Embracing India's Rich Traditions"
      ]
    },
    business: {
      title: "Junior Business Person Program",
      duration: "36 Hours (6 Months)",
      image: "https://images.pexels.com/photos/1181772/pexels-photo-1181772.jpeg?auto=compress&cs=tinysrgb&w=800",
      overview: "Comprehensive business program for students aged 16-21 to develop entrepreneurial skills.",
      ageGroup: "16-21 years",
      modules: [
        {
          title: "Introduction to Business and Entrepreneurship",
          duration: "4 hours online",
          topics: ["Defining business and entrepreneurship", "Types of businesses", "Entrepreneurial mindset", "Success case studies"]
        },
        {
          title: "Business Planning and Strategy", 
          duration: "6 hours online",
          topics: ["Business planning process", "Market research", "Competitive analysis", "Business model canvas"]
        },
        {
          title: "Financial Literacy and Management",
          duration: "6 hours online", 
          topics: ["Financial statements", "Budgeting and forecasting", "Funding options", "Financial decision-making"]
        },
        {
          title: "Marketing and Sales",
          duration: "6 hours online",
          topics: ["Marketing strategies", "Target market identification", "Branding and positioning", "Sales techniques"]
        },
        {
          title: "Leadership and Team Management",
          duration: "4 hours online",
          topics: ["Leadership styles", "Team building", "Communication", "Time management"]
        }
      ],
      offlineActivities: [
        "Business Idea Generation and Pitching (2 hours)",
        "Business Plan Development (2 hours)",
        "Financial Planning and Management (2 hours)", 
        "Marketing and Sales Strategies (2 hours)",
        "Leadership and Team Management (2 hours)"
      ]
    },
    ageGroups: {
      title: "Age-Specific Programs",
      duration: "Tailored by Age Group",
      image: "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800",
      overview: "Specialized programs designed for different age groups with age-appropriate content.",
      groups: [
        {
          name: "Junior Leaders (4-7 years)",
          modules: [
            "Friendship Foundations",
            "The Sharing Circle", 
            "Powerful Phrases",
            "Public Place Protocols",
            "Personal Pride",
            "Cultural Connections",
            "The ABCs of Table Manners and Dining"
          ]
        },
        {
          name: "Global Youngsters (8-12 years)",
          modules: [
            "Social Spark",
            "Confident Presentations",
            "First Impressions", 
            "Respectful Relationships",
            "Active Listening",
            "Phone Protocol",
            "Digital Citizenship",
            "Public Place Etiquette"
          ]
        },
        {
          name: "Young Visionaries (14-17 years)",
          modules: [
            "Clear Communication",
            "Leadership Essentials",
            "Global Dining Etiquette",
            "Engaging Conversations",
            "Online Etiquette", 
            "Public Place Manners",
            "Personal Branding",
            "Intergenerational Respect",
            "Positive Attitude"
          ]
        }
      ]
    }
  };

  const currentProgram = programs[activeProgram];

  return (
    <section id="programs" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Programs</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive programs designed to nurture students at every stage of their development journey.
          </p>
        </div>

        {/* Program Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {Object.entries(programs).map(([key, program]) => (
            <button
              key={key}
              onClick={() => setActiveProgram(key)}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors duration-200 ${
                activeProgram === key
                  ? 'bg-yellow-700 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-yellow-100'
              }`}
            >
              {program.title}
            </button>
          ))}
        </div>

        {/* Program Content */}
        <div className="bg-gray-50 rounded-2xl p-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <img
                src={currentProgram.image}
                alt={currentProgram.title}
                className="rounded-xl shadow-lg w-full"
              />
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">{currentProgram.title}</h3>
                <div className="flex items-center gap-4 text-gray-600 mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="h-5 w-5" />
                    <span>{currentProgram.duration}</span>
                  </div>
                  {activeProgram === 'business' && (
                    <div className="flex items-center gap-1">
                      <Users className="h-5 w-5" />
                      <span>{currentProgram.ageGroup}</span>
                    </div>
                  )}
                </div>
                <p className="text-lg text-gray-600 leading-relaxed">{currentProgram.overview}</p>
              </div>

              {/* Holistic Program Details */}
              {activeProgram === 'holistic' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white p-4 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-700">{currentProgram.structure.online}</div>
                      <div className="text-gray-600">Online Hours</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg">
                      <div className="text-2xl font-bold text-yellow-700">{currentProgram.structure.offline}</div>
                      <div className="text-gray-600">Offline Hours</div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-xl font-semibold text-gray-900">Program Modules</h4>
                    {currentProgram.modules.map((module, index) => (
                      <div key={index} className="bg-white p-4 rounded-lg">
                        <h5 className="font-semibold text-gray-900 mb-2">{module.title}</h5>
                        {module.options ? (
                          <div className="space-y-2">
                            {module.options.map((option, optIndex) => (
                              <div key={optIndex}>
                                <div className="font-medium text-gray-800">{option.name}:</div>
                                <ul className="list-disc list-inside text-gray-600 ml-4">
                                  {option.subjects.map((subject, subIndex) => (
                                    <li key={subIndex}>{subject}</li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <ul className="list-disc list-inside text-gray-600">
                            {module.subjects.map((subject, subIndex) => (
                              <li key={subIndex}>{subject}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-3">Offline Camp Activities</h4>
                    <ul className="space-y-2">
                      {currentProgram.offlineActivities.map((activity, index) => (
                        <li key={index} className="flex items-center gap-2 text-gray-600">
                          <ChevronRight className="h-4 w-4 text-yellow-700" />
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Finishing School Details */}
              {activeProgram === 'finishing' && (
                <div className="space-y-4">
                  <h4 className="text-xl font-semibold text-gray-900">Program Modules</h4>
                  <div className="grid grid-cols-1 gap-2 max-h-96 overflow-y-auto">
                    {currentProgram.modules.map((module, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 bg-white rounded">
                        <Star className="h-4 w-4 text-yellow-700" />
                        <span className="text-gray-700">{module}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Business Program Details */}
              {activeProgram === 'business' && (
                <div className="space-y-6">
                  <div className="space-y-4">
                    <h4 className="text-xl font-semibold text-gray-900">Online Modules</h4>
                    {currentProgram.modules.map((module, index) => (
                      <div key={index} className="bg-white p-4 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <h5 className="font-semibold text-gray-900">{module.title}</h5>
                          <span className="text-sm text-yellow-700 font-medium">{module.duration}</span>
                        </div>
                        <ul className="list-disc list-inside text-gray-600">
                          {module.topics.map((topic, topicIndex) => (
                            <li key={topicIndex}>{topic}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-3">Offline Sessions (10 hours)</h4>
                    <ul className="space-y-2">
                      {currentProgram.offlineActivities.map((activity, index) => (
                        <li key={index} className="flex items-center gap-2 text-gray-600">
                          <ChevronRight className="h-4 w-4 text-yellow-700" />
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Age Groups Details */}
              {activeProgram === 'ageGroups' && (
                <div className="space-y-6">
                  {currentProgram.groups.map((group, index) => (
                    <div key={index} className="bg-white p-6 rounded-lg">
                      <h4 className="text-xl font-semibold text-gray-900 mb-4">{group.name}</h4>
                      <div className="grid grid-cols-1 gap-2">
                        {group.modules.map((module, moduleIndex) => (
                          <div key={moduleIndex} className="flex items-center gap-2">
                            <BookOpen className="h-4 w-4 text-yellow-700" />
                            <span className="text-gray-700">{module}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;